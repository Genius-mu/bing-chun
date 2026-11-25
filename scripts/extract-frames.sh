#!/usr/bin/env bash
# Turn a Google Flow clip into a WebP frame sequence for the scroll story.
# Usage: bash scripts/extract-frames.sh path/to/clip.mp4 folder-name
# Example: bash scripts/extract-frames.sh ~/Downloads/explode.mp4 explode
# Output: public/frames/<folder-name>/001.webp, 002.webp, ...
# Then update the frame count for that clip in lib/story.ts.
set -euo pipefail
IN="$1"; NAME="$2"; OUT="public/frames/$NAME"
mkdir -p "$OUT"
rm -f "$OUT"/*.webp
ffmpeg -v error -y -i "$IN" -vf scale=1280:-2 -c:v libwebp -quality 72 -compression_level 6 "$OUT/%03d.webp"
echo "$NAME: $(ls "$OUT" | wc -l) frames written to $OUT"
