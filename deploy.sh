#!/usr/bin/env bash
# Pulls the latest build and copies it into public_html.
# Usage: bash deploy.sh [target-dir]   (default: ../public_html)
# Never touches cms/data or cms/uploads contents on the server.
set -euo pipefail
cd "$(dirname "$0")"
TARGET="${1:-../public_html}"

git pull --ff-only origin deploy

if [ ! -d "$TARGET" ]; then
  echo "Target folder $TARGET not found" >&2
  exit 1
fi

cp -a site/. "$TARGET"/
chmod 755 "$TARGET/cms/data" "$TARGET/cms/uploads"
echo "Deployed $(git log -1 --format='%h %s') to $TARGET"
