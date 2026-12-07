#!/bin/sh
# The guides' covers show a crop of a real Visor screen. This cuts those crops
# from the dark screenshots into public/images/guides/<guide>.jpg, which the
# guide's header shows and its og.png route draws. Run it after retaking the
# screenshots (macOS: sips).
set -eu
cd "$(dirname "$0")/.."
SHOTS=public/docs/shots
OUT=public/images/guides
TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT
mkdir -p "$OUT"

# cover <guide> <shot> <height> <width> <top> <left>, in the screenshot's pixels.
cover() {
  sips -s format png "$SHOTS/$2-dark.webp" --out "$TMP/full.png" >/dev/null
  sips -c "$3" "$4" --cropOffset "$5" "$6" "$TMP/full.png" --out "$TMP/crop.png" >/dev/null
  sips -Z 1000 -s format jpeg -s formatOptions 82 "$TMP/crop.png" --out "$OUT/$1.jpg" >/dev/null
}

cover supervisord-config-options config-editor 1360 1500 140 500
cover exited-too-quickly config-explain 1360 1500 140 500
cover supervisor-sock-no-such-file doctor 1380 1520 120 620
cover celery dashboard 1360 1500 140 500
cover laravel-horizon-mac popover 1120 720 0 0
