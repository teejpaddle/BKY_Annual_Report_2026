#!/bin/bash
# Resize photos for the digital edition and copy them into media/<section>/.
# Works on macOS with no installs (uses the built-in `sips` tool). HEIC is converted to JPEG.
#
# Usage:
#   tools/prepare-photos.sh <section-folder> <kind> <photo> [more photos...]
#
#   <section-folder>  the section's id, e.g. rsc, campus-hangouts, mission-raajipo
#   <kind>            gallery1 | gallery2 | feature | poster | photo
#
# Examples:
#   tools/prepare-photos.sh mission-raajipo feature ~/Desktop/raajipo.jpg
#   tools/prepare-photos.sh rsc gallery2 ~/Desktop/RSC\ picks/*.jpg
#
# The script prints the lines to paste into content/report.js.
set -euo pipefail

if [ $# -lt 3 ]; then
  sed -n '2,15p' "$0"; exit 1
fi

sec="$1"; kind="$2"; shift 2
root="$(cd "$(dirname "$0")/.." && pwd)"
out="$root/media/$sec"
mkdir -p "$out"

case "$kind" in
  feature|poster|photo) size=1600 ;;
  gallery1|gallery2)    size=1400 ;;
  *) echo "Unknown kind: $kind (use gallery1, gallery2, feature, poster, or photo)"; exit 1 ;;
esac

n=$(find "$out" -maxdepth 1 -name "$kind-*.jpg" | wc -l | tr -d ' ')
for f in "$@"; do
  if [ "$kind" = gallery1 ] || [ "$kind" = gallery2 ]; then
    n=$((n + 1)); name=$(printf '%s-%02d.jpg' "$kind" "$n")
  else
    name="$kind.jpg"
  fi
  sips -s format jpeg -s formatOptions 80 -Z "$size" "$f" --out "$out/$name" >/dev/null
  echo "\"media/$sec/$name\","
done
