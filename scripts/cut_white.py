#!/usr/bin/env python3
"""FAIRY — cut a white-background painting into a clean RGBA overlay.

Only white pixels CONNECTED TO THE CANVAS BORDER are treated as
background, so interior whites (feathers, petals) survive untouched.
A closing pass seals hairline white gaps between feathers so the
flood cannot leak into the body; tiny orphan specks are dropped.
"""
import numpy as np
from PIL import Image, ImageFilter
from collections import deque
import sys

def flood_border(mask):
    H, W = mask.shape
    ext = np.zeros_like(mask, dtype=bool)
    dq = deque()
    for x in range(W):
        for y in (0, H - 1):
            if mask[y, x] and not ext[y, x]:
                ext[y, x] = True; dq.append((y, x))
    for y in range(H):
        for x in (0, W - 1):
            if mask[y, x] and not ext[y, x]:
                ext[y, x] = True; dq.append((y, x))
    while dq:
        y, x = dq.popleft()
        if y > 0 and mask[y-1, x] and not ext[y-1, x]: ext[y-1, x] = True; dq.append((y-1, x))
        if y < H-1 and mask[y+1, x] and not ext[y+1, x]: ext[y+1, x] = True; dq.append((y+1, x))
        if x > 0 and mask[y, x-1] and not ext[y, x-1]: ext[y, x-1] = True; dq.append((y, x-1))
        if x < W-1 and mask[y, x+1] and not ext[y, x+1]: ext[y, x+1] = True; dq.append((y, x+1))
    return ext

def cut(src, dst, keep_min=260):
    im = Image.open(src).convert('RGB')
    arr = np.array(im).astype(np.float32)
    lum = arr.mean(axis=-1)
    chroma = arr.max(axis=-1) - arr.min(axis=-1)
    whitish = (lum >= 245) & (chroma <= 9)

    # seal hairline white channels between feathers
    notbg = (~whitish).astype(np.uint8) * 255
    notbg = Image.fromarray(notbg).filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.MinFilter(5))
    solid = np.array(notbg) > 0

    # background = whitish pixels still reachable from the border
    bg = flood_border(~solid)

    # drop orphan specks: components smaller than keep_min px are background
    fg = ~bg
    lbl = np.zeros(fg.shape, dtype=np.int32)
    cur = 0
    sizes = {}
    for y in range(fg.shape[0]):
        for x in range(fg.shape[1]):
            if fg[y, x] and lbl[y, x] == 0:
                cur += 1
                dq = deque([(y, x)]); lbl[y, x] = cur; n = 0
                while dq:
                    cy, cx = dq.popleft(); n += 1
                    for dy, dx in ((1,0),(-1,0),(0,1),(0,-1)):
                        ny, nx = cy+dy, cx+dx
                        if 0 <= ny < fg.shape[0] and 0 <= nx < fg.shape[1] and fg[ny, nx] and lbl[ny, nx] == 0:
                            lbl[ny, nx] = cur; dq.append((ny, nx))
                sizes[cur] = n
    for cid, n in sizes.items():
        if n < keep_min:
            bg[lbl == cid] = True
    fg = ~bg

    alpha = np.where(fg, 255, 0).astype(np.uint8)
    a_img = Image.fromarray(alpha).filter(ImageFilter.GaussianBlur(0.8))
    alpha = np.array(a_img).astype(np.float32)

    # decontaminate: un-matt the AA edge against white
    a = alpha / 255.0
    semi = (alpha > 8) & (alpha < 252)
    sa = np.maximum(a, 1e-3)
    for c in range(3):
        un = (arr[..., c] - 255.0 * (1.0 - sa)) / sa
        arr[..., c] = np.where(semi, np.clip(un, 0, 255), arr[..., c])

    out = np.dstack([arr, alpha]).astype(np.uint8)
    Image.fromarray(out).save(dst, optimize=True)
    print(f'{dst}: fg px {int(fg.sum())}')

if __name__ == '__main__':
    cut(sys.argv[1], sys.argv[2])
