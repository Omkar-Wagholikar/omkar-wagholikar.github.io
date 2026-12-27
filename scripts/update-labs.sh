#!/usr/bin/env bash
# Rebuilds the WebAssembly demos on /labs from the project repos next to this one
# and copies them into public/wasm. Each project's own web/build.sh does the work.
set -euo pipefail
site="$(cd "$(dirname "$0")/.." && pwd)"
for project in toy_grep Bloom_rs myDb Orbital8; do
  echo "building $project"
  sh "$site/../$project/web/build.sh"
  cp "$site/../$project"/web/*.wasm "$site/public/wasm/"
done
chmod 644 "$site"/public/wasm/*.wasm
