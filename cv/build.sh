#!/usr/bin/env bash
# Rebuilds both résumé PDFs in assets/ from cv-es.html and cv-en.html.
# Needs Google Chrome and the Lato font (Ubuntu: fonts-lato).
set -euo pipefail
cd "$(dirname "$0")"
profile="${XDG_CACHE_HOME:-$HOME/.cache}/cv-chrome"
pdf() {
  google-chrome --headless=new --user-data-dir="$profile" --no-pdf-header-footer --print-to-pdf="$PWD/../assets/$2" "file://$PWD/$1" 2>/dev/null
  echo "assets/$2"
}
pdf cv-es.html Angel-Rodriguez-CV-ES.pdf
pdf cv-en.html Angel-Rodriguez-Resume.pdf
