#!/bin/bash
# FAIRY — the garden of the morning · Christian redesign art suite.
# Luminous morning garden: wisteria trellis, gold light, doves.
set -u
RAW=/home/z/my-project/fairy-invitation/_raw-art
mkdir -p "$RAW/cands"

gen () {
  local name="$1" size="$2" prompt="$3"
  for attempt in 1 2 3 4 5 6 7 8 9 10; do
    [ -s "$RAW/$name.png" ] && { echo "have $name"; return 0; }
    echo "== fairy/$name attempt $attempt"
    if timeout 150 z-ai image -p "$prompt" -o "$RAW/$name.png" -s "$size" 2>&1 | grep -q 'completed'; then
      echo "ok fairy/$name"; sleep 8; return 0
    fi
    rm -f "$RAW/$name.png"
    sleep $((18 + attempt * 8))
  done
  echo "FAILED fairy/$name"
}

STYLE="flat painted illustration in the manner of a Renaissance garden fresco with delicate gold leaf accents, luxury wedding stationery artwork, soft wisteria lilac and celadon green with muted matte antique gold and warm cream ivory, absolutely no photorealism, no photograph, no 3D rendering, no glossy metallic bevel, uniform matte finish, crisp clean silhouette, isolated on pure white background, high detail, no text, no letters, no watermark"

# 1 — hero arch: luminous garden trellis arch with EMPTY pale interior
for i in 1 2 3 4 5 6; do
  f="$RAW/cands/arch-$i.png"
  [ -s "$f" ] && continue
  echo "== fairy trellis arch roll $i"
  if timeout 150 z-ai image -p "one single grand garden trellis archway perfectly centred filling most of the frame, an elegant arched pavilion of pale ivory lattice trellis with slender matte antique gold trim, lush wisteria vines in soft lilac cascading down both sides of the arch with tiny cream blossoms, the arch crowned with a small delicate gold finial, THE OPENING INSIDE THE ARCHWAY IS COMPLETELY EMPTY PURE WHITE BLANK SPACE IDENTICAL TO THE PLAIN WHITE BACKGROUND, absolutely no lattice and no vines crossing the opening, the archway interior is just an empty white glow, everything outside the arch pure white empty too, flat painted illustration in the manner of a Renaissance garden fresco with gold leaf, luxury wedding stationery artwork, soft wisteria lilac and celadon green with muted matte antique gold and warm cream, no photorealism, no 3D rendering, uniform matte finish, crisp clean silhouette, high detail, no text, no watermark" -o "$f" -s 1152x864 2>&1 | grep -q 'completed'; then
    echo "ok roll $i"; sleep 6
  else
    echo "fail roll $i"; rm -f "$f"; sleep $((15 + i * 5))
  fi
done
echo ROLLS-DONE

# 2 — garden lantern (vine-wrapped morning lantern)
gen lantern-fairy 768x1344 "one slender hanging garden lantern wrapped in delicate wisteria vine with tiny lilac blossoms, matte antique gold frame with fine pierced openwork, soft warm cream glass panels glowing gently, small ornate chain rising to a ring at the top, small gold cap at base and crown, $STYLE"

# 3 — corner ornament (NO frame)
gen corner-fairy 1024x1024 "one top-left corner arrangement of slender matte antique gold vines with cascading wisteria lilac blossoms and fine celadon green leaves hugging the top-left corner of the canvas and curving gently inward toward the centre like an open garland, absolutely no frame, no border, no square panel, no rectangle, only the free-flowing vines and blossoms themselves, thin delicate lines, generous pure white empty space on the right and bottom, $STYLE"

# 4 — doves
gen dove-fairy 1024x1024 "one elegant white dove in gentle flight carrying a small wisteria sprig in its beak, fine matte gold outline on soft ivory feathers, small gold halo ring behind its head, wings spread gracefully upward, centred with generous white margin, $STYLE"

# 5 — wisteria + lily cluster (NO pure white petals)
gen wisteria-fairy 1024x1024 "one tight lush cluster of soft lilac wisteria blooms and warm cream lilies with honey gold centres and rich celadon green leaves, petals in soft lilac and warm cream tones never pure stark white, flowers overlapping densely with foliage filling every gap between blooms, soft painterly matte illustration, muted jewel tones, crisp clean edges, isolated on pure white background, high detail, no text, no watermark"

# 6 — wax seal: honey gold wax with dove emboss
gen seal-fairy 1024x1024 "one round soft honey gold wax seal stamped with an embossed matte antique gold dove with olive sprig at its centre, wreathed in a small laurel of wisteria leaves, fine beaded pressed edge, slightly imperfect hand-poured wax rim, matte finish, centred, generous white margin, $STYLE"

# 7 — swag garland (wide)
gen swag-fairy 1344x768 "one elegant hanging garland swag curving in a gentle arc across the canvas, made of small lilac wisteria blooms and cream rosebuds with rich matte gold leaves and thin gold ribbon tied at both upper corners, dense colourful flowers and foliage with no empty white gaps inside the garland, soft painterly matte illustration, muted jewel tones, crisp clean edges, isolated on pure white background, high detail, no text, no watermark"

# 8 — pavilion (closing plate): isolated wisteria pavilion
gen pavilion-fairy 1152x864 "one single graceful garden pavilion of pale ivory lattice trellis with a slender matte gold finial at its crown, soft wisteria vines cascading over its arched roof, warm light glowing within, the pavilion drawn entirely alone and complete, crisp clean silhouette of the pavilion only, absolutely no trees, no landscape, no ground scenery, no sky, everything around the pavilion pure white empty background, painted matte illustration, no photorealism, high detail, no text, no watermark"

echo FAIRY-DONE
