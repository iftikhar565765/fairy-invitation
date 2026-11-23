#!/usr/bin/env python3
"""FAIRY — defringe the art assets.

The generated PNGs carry a white paint halo at their silhouettes (the
generator matted them on pure white, leaving semi-transparent white
pixels along every edge). On the page this reads as a white outline
around the decorations.

Pass A  · white-halo kill: semi-transparent, near-white, low-chroma
          pixels are demoted to a whisper of alpha.
Pass B  · feather: a hair of blur on the alpha so the demoted band
          does not step.
Pass C  · decontaminate: remaining semi-transparent pixels are
          un-matted against white so the fringe carries art colour.

Opaque artwork (the dove's white feathers, cream petals) is untouched:
only pixels that are already partially transparent are edited.
"""
import numpy as np
from PIL import Image, ImageFilter
import os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ART = os.path.join(ROOT, 'assets', 'art')

TARGETS = [
    'corner-fairy.png', 'divider-fairy.png', 'dove-fairy.png',
    'pavilion-fairy.png', 'sunburst-fairy.png', 'swag-fairy.png',
    'wisteria-fairy.png',
]

def fringe_ratio(alpha, rgb):
    band = (alpha > 8) & (alpha < 220)
    if band.sum() == 0:
        return 0.0
    lum = rgb.mean(axis=-1)
    white = (lum > 200) & (rgb.std(axis=-1) < 26)
    return (band & white).sum() / band.sum()

def defringe(path):
    im = Image.open(path).convert('RGBA')
    arr = np.array(im).astype(np.float32)
    alpha = arr[..., 3]
    rgb = arr[..., :3]

    before = fringe_ratio(alpha, rgb)

    # ── Pass A · kill the white halo paint ────────────────────────
    lum = rgb.mean(axis=-1)
    chroma = rgb.max(axis=-1) - rgb.min(axis=-1)
    halo = (alpha > 8) & (alpha < 200) & (lum > 185) & (chroma < 44)
    alpha[halo] = np.minimum(alpha[halo], 48)

    # ── Pass B · feather the alpha ────────────────────────────────
    a_img = Image.fromarray(alpha.astype(np.uint8), 'L')
    a_img = a_img.filter(ImageFilter.GaussianBlur(0.7))
    alpha = np.array(a_img).astype(np.float32)

    # ── Pass C · un-matt the remaining semi-transparent pixels ────
    a = alpha / 255.0
    semi = (alpha > 8) & (alpha < 252)
    sa = np.maximum(a, 1e-3)
    for c in range(3):
        un = (rgb[..., c] - 255.0 * (1.0 - sa)) / sa
        rgb[..., c] = np.where(semi, np.clip(un, 0, 255), rgb[..., c])

    out = np.dstack([rgb, alpha]).astype(np.uint8)
    Image.fromarray(out, 'RGBA').save(path, optimize=True)

    after = fringe_ratio(out[..., 3].astype(np.float32),
                         out[..., :3].astype(np.float32))
    return before, after

def main():
    for name in TARGETS:
        p = os.path.join(ART, name)
        if not os.path.exists(p):
            print(f'skip (missing): {name}')
            continue
        b, a = defringe(p)
        print(f'{name:24s} fringe {b:.3f} -> {a:.3f}')

if __name__ == '__main__':
    main()
