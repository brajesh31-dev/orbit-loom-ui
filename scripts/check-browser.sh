#!/usr/bin/env bash
set -eu
browser="${BROWSER_BIN:-}"
if [ -z "$browser" ]; then
  for name in chromium chromium-browser google-chrome google-chrome-stable; do
    if command -v "$name" >/dev/null 2>&1 && "$name" --version >/dev/null 2>&1; then browser="$(command -v "$name")"; break; fi
  done
fi
if [ -z "$browser" ]; then echo "Chromium or Chrome is required" >&2; exit 1; fi
test_root="$(cd -- "$(dirname -- "$0")/.." && pwd)"
work="$(mktemp -d)"
trap 'rm -rf -- "$work"' EXIT
for setting in normal reduced; do
  motion=()
  if [ "$setting" = reduced ]; then motion+=(--force-prefers-reduced-motion); fi
  if ! "$browser" --headless --no-sandbox --disable-gpu --disable-dev-shm-usage --allow-file-access-from-files --virtual-time-budget=6000 --user-data-dir="$work/$setting" "${motion[@]}" --dump-dom "file://$test_root/test/browser.html?motion=$setting" >"$work/$setting-result" 2>"$work/$setting-log"; then
    cat "$work/$setting-log" >&2; exit 1
  fi
  grep -q 'data-result="pass"' "$work/$setting-result" || { cat "$work/$setting-result" >&2; exit 1; }
  grep -o 'PASS: [^<]*' "$work/$setting-result"
done
