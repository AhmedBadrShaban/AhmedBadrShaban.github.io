#!/bin/bash
# usage: make-track.sh INPUT_FILE [start=0] [seconds=240] -> public/audio/background.mp3 (mono, 80k, fades)
set -e
IN="$1"; S="${2:-0}"; D="${3:-240}"
DIR="$(cd "$(dirname "$0")" && pwd)"
mkdir -p "$DIR/public/audio"
ffmpeg -v error -y -ss "$S" -t "$D" -i "$IN" -ac 1 -b:a 80k -af "afade=t=in:d=2,afade=t=out:st=$((D-4)):d=4" "$DIR/public/audio/background.mp3"
ls -l "$DIR/public/audio/background.mp3"
