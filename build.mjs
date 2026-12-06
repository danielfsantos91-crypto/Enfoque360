import { existsSync } from 'node:fs';
for (const p of ['public/index.html','public/iris.js','public/marca.js','public/assets/fachada.png']) { if (!existsSync(p)) throw new Error('Arquivo obrigatório ausente: '+p); }
console.log('Portal validado.');
