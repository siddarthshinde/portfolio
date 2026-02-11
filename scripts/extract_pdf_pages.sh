#!/usr/bin/env bash
set -euo pipefail

if [[ $# -lt 1 ]]; then
  echo "Usage: $0 <portfolio-pdf> [output-dir]"
  exit 1
fi

pdf_path="$1"
out_dir="${2:-assets/pages}"

if [[ ! -f "$pdf_path" ]]; then
  echo "PDF not found: $pdf_path"
  exit 1
fi

if ! command -v gs >/dev/null 2>&1; then
  echo "Ghostscript (gs) is required but not installed."
  exit 1
fi

mkdir -p "$out_dir"

# 144 DPI gives a good quality/performance balance for web portfolio pages.
gs -dNOPAUSE -dBATCH -sDEVICE=jpeg -dJPEGQ=80 -r144 \
  -sOutputFile="$out_dir/page-%02d.jpg" "$pdf_path"

echo "Export complete: $out_dir"
