import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, resolve, extname } from 'node:path';

const root = resolve('public');
const required = ['index.html', 'iris.js', 'marca.js', 'assets/IMG-20261206-WA0342.jpg'];
const errors = [];
for (const name of required) if (!existsSync(join(root, name))) errors.push('Arquivo obrigatório ausente: ' + name);

function scan(dir) {
  for (const item of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, item.name);
    if (item.isDirectory()) { scan(path); continue; }
    if (!item.isFile()) continue;
    if (extname(item.name).toLowerCase() === '.pdf') {
      const data = readFileSync(path);
      if (data.length < 100 || data.subarray(0, 5).toString('ascii') !== '%PDF-')
        errors.push('PDF inválido: ' + path);
      if (data.length > 25 * 1024 * 1024)
        errors.push('PDF acima do limite de 25 MB: ' + path);
    }
  }
}
scan(root);

const html = readFileSync(join(root, 'index.html'), 'utf8');
const refs = [...html.matchAll(/(?:href|src)\s*=\s*["']([^"']+)["']/gi)].map(m => m[1]);
for (const ref of refs) {
  if (/^(?:https?:|mailto:|tel:|data:|javascript:|#|\/\/)/i.test(ref)) continue;
  const pathname = decodeURIComponent(ref.split(/[?#]/)[0]);
  if (!pathname || /\$\{|\{\{/.test(pathname)) continue;
  const target = resolve(root, pathname.replace(/^\//, ''));
  if (!(target === root || target.startsWith(root + '/')) || !existsSync(target))
    errors.push('Link local sem arquivo: ' + ref);
}
if (errors.length) {
  for (const error of errors) console.error('ERRO: ' + error);
  process.exit(1);
}
console.log('Validação concluída: arquivos essenciais, PDFs e links locais conferidos.');
