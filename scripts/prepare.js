// Copia o aplicativo (src/index.html) para www/, a pasta usada pelo Android e pelo Windows.
const fs = require('fs'), path = require('path');
const raiz = path.join(__dirname, '..');
const origem = path.join(raiz, 'src', 'index.html');
if (!fs.existsSync(origem)) { console.error('Falta src/index.html'); process.exit(1); }
fs.mkdirSync(path.join(raiz, 'www'), { recursive: true });
fs.copyFileSync(origem, path.join(raiz, 'www', 'index.html'));
console.log('www/index.html pronto (' + fs.statSync(origem).size + ' bytes)');
