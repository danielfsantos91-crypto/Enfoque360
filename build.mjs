import { existsSync } from 'node:fs';
for (const p of ['public/index.html','public/iris.js','public/marca.js','public/assets/IMG-20261206-WA0342.jpg']) { if (!existsSync(p)) throw new Error('Arquivo obrigatório ausente: '+p); }
console.log('Portal validado.');
