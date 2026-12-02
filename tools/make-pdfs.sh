#!/bin/sh
# Rebuild submission/01_Report.pdf and 03_AI_Evidence.pdf from docs/ (needs Google Chrome + internet for marked/mermaid CDN).
set -e
ROOT=$(cd "$(dirname "$0")/.." && pwd)
TMP=$(mktemp -d)
python3 "$ROOT/tools/mkpdf.py" "$TMP"
CH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
"$CH" --headless=new --disable-gpu --no-pdf-header-footer --virtual-time-budget=15000 --print-to-pdf="$ROOT/submission/01_Report.pdf" "file://$TMP/report.html"
"$CH" --headless=new --disable-gpu --no-pdf-header-footer --virtual-time-budget=15000 --print-to-pdf="$ROOT/submission/03_AI_Evidence.pdf" "file://$TMP/ai.html"
