// Tạo cặp khoá VAPID cho thông báo đẩy, lưu ngoài repo ở ~/.config/shime-push/vapid.json (chỉ chạy một lần).
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const file = path.join(os.homedir(), '.config/shime-push/vapid.json');
if (fs.existsSync(file)) { console.log('Đã có khoá:', file); process.exit(0); }
const { publicKey, privateKey } = crypto.generateKeyPairSync('ec', { namedCurve: 'P-256' });
const pub = publicKey.export({ format: 'jwk' });
const raw = Buffer.concat([Buffer.from([4]), Buffer.from(pub.x, 'base64url'), Buffer.from(pub.y, 'base64url')]).toString('base64url');
fs.mkdirSync(path.dirname(file), { recursive: true, mode: 0o700 });
fs.writeFileSync(file, JSON.stringify({ publicKey: raw, privateJwk: privateKey.export({ format: 'jwk' }) }, null, 2), { mode: 0o600 });
console.log('Khoá công khai:', raw);
