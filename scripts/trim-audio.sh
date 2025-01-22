#!/bin/bash

# Create output directory if it doesn't exist
mkdir -p assets/audio/trimmed

# Trim each audio file to 1 minute
for file in assets/audio/*-10min.mp3; do
  if [ -f "$file" ]; then
    filename=$(basename "$file")
    newname=${filename/-10min/-1min}
    ffmpeg -i "$file" -t 60 "assets/audio/trimmed/$newname"
  fi
done 