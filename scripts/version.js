// Imprime a versão do app, lida de src/index.html (APP_VER).
const fs = require('fs'), path = require('path');
const t = fs.readFileSync(path.join(__dirname, '..', 'src', 'index.html'), 'utf8');
const m = t.match(/APP_VER\s*=\s*'(\d+\.\d+\.\d+)'/);
if (!m) { console.error('APP_VER não encontrado'); process.exit(1); }
process.stdout.write(m[1]);
