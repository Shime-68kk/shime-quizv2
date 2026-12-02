#!/usr/bin/env bash
# Đưa Shime lên Cloudflare. Lần đầu: tự tạo kho KV, deploy, rồi cài khoá bí mật VAPID.
# Chạy: ./tools/deploy.sh   (cần đăng nhập Cloudflare: npx wrangler login)
set -euo pipefail
cd "$(dirname "$0")/.."
npx wrangler whoami >/dev/null 2>&1 || npx wrangler login
if grep -q THAY_BANG_ID_KV wrangler.jsonc; then
  ID=$(npx wrangler kv namespace create SHIME 2>&1 | grep -oE '[0-9a-f]{32}' | head -1)
  [ -n "$ID" ] || { echo "Không tạo được KV"; exit 1; }
  sed -i "s/THAY_BANG_ID_KV/$ID/" wrangler.jsonc
  echo "Đã tạo KV: $ID"
  FIRST=1
fi
node tools/gen-topics.mjs
npx wrangler deploy
if [ "${FIRST:-0}" = 1 ] || [ "${SET_SECRET:-0}" = 1 ]; then
  node -e "process.stdout.write(JSON.stringify(require(require('os').homedir()+'/.config/shime-push/vapid.json').privateJwk))" | npx wrangler secret put VAPID_JWK
fi
