#!/bin/bash
set -e

ZIP_PATH="$1"
GAME_NAME="$2"

if [ -z "$ZIP_PATH" ] || [ -z "$GAME_NAME" ]; then
  echo "Использование:"
  echo "bash scripts/install-build.sh ПУТЬ_К_ZIP НАЗВАНИЕ_ИГРЫ"
  echo ""
  echo "Пример:"
  echo "bash scripts/install-build.sh ~/Downloads/CircusWeb5.zip circus"
  exit 1
fi

if [ ! -f "$ZIP_PATH" ]; then
  echo "Ошибка: архив не найден:"
  echo "$ZIP_PATH"
  exit 1
fi

PROJECT_DIR="$HOME/game_portfolio_react_fullstack/frontend"
TARGET_DIR="$PROJECT_DIR/public/play/$GAME_NAME"
TMP_DIR="$HOME/${GAME_NAME}_build_tmp"

echo ""
echo "Устанавливаю билд:"
echo "$ZIP_PATH"
echo ""
echo "Игра:"
echo "$GAME_NAME"
echo ""

rm -rf "$TMP_DIR"
mkdir -p "$TMP_DIR"

unzip -o "$ZIP_PATH" -d "$TMP_DIR"

UNITY_ROOT=""

while IFS= read -r file; do
  dir="$(dirname "$file")"
  if [ -d "$dir/Build" ]; then
    UNITY_ROOT="$dir"
    break
  fi
done < <(find "$TMP_DIR" -name "index.html")

if [ -z "$UNITY_ROOT" ]; then
  echo "Ошибка: не найден Unity WebGL билд."
  echo "В архиве должен быть index.html и папка Build."
  exit 1
fi

echo "Найден билд:"
echo "$UNITY_ROOT"

mkdir -p "$PROJECT_DIR/public/play"
rm -rf "$TARGET_DIR"
mkdir -p "$TARGET_DIR"

cp -R "$UNITY_ROOT/"* "$TARGET_DIR/"

echo ""
echo "Готово. Билд установлен сюда:"
echo "$TARGET_DIR"
echo ""
echo "Проверка:"
echo "http://localhost:5173/play/$GAME_NAME/index.html"
