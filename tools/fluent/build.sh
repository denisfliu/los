#!/bin/bash
# Rebuild lib/js/fluent.js from entry.js with the versions pinned in package.json.
set -e
cd "$(dirname "$0")"
npm ci --silent 2>/dev/null || npm install --silent
npx esbuild entry.js --bundle --minify --format=iife --target=es2021 --legal-comments=none --outfile=../../lib/js/fluent.js
