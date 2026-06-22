#!/bin/bash

GAME=$1
ZIP=$2

if [ -z "$GAME" ] || [ -z "$ZIP" ]; then
  echo "Usage: bash scripts/update-game.sh circus ~/Downloads/file.zip"
  exit 1
fi

PROJECT="$HOME/game_portfolio_react_fullstack/frontend"
TARGET="$PROJECT/public/play/$GAME"
TMP="$HOME/tmp_$GAME"

rm -rf "$TMP"
mkdir -p "$TMP"

unzip -o "$ZIP" -d "$TMP"

UNITY_ROOT=$(find "$TMP" -name index.html | head -n 1 | xargs dirname)

rm -rf "$TARGET"
mkdir -p "$TARGET"

cp -R "$UNITY_ROOT/"* "$TARGET/"

echo "DONE: $GAME updated"
