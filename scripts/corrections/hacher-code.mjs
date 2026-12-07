#!/usr/bin/env node
// Calcule l'empreinte bcrypt d'un code d'accès de corrigé, EN LOCAL.
// Usage : node scripts/corrections/hacher-code.mjs
// Le code est saisi sans affichage à l'écran ; seule l'empreinte est imprimée.
// Elle se colle ensuite dans supabase/corrections/ajouter-un-corrige.sql (<HASH_BCRYPT>).
// Ne jamais écrire le code en clair dans un fichier, un commit ou un message.
import bcrypt from 'bcryptjs';

const COST = 10;

function readHidden(prompt) {
  return new Promise((resolve) => {
    const { stdin, stderr } = process;
    if (!stdin.isTTY) {
      // Entrée redirigée (ex. tests) : lecture directe, sans écho.
      let data = '';
      stdin.setEncoding('utf8');
      stdin.on('data', (c) => (data += c));
      stdin.on('end', () => resolve(data.replace(/\r?\n$/, '')));
      return;
    }
    stderr.write(prompt);
    let value = '';
    stdin.setRawMode(true);
    stdin.resume();
    stdin.setEncoding('utf8');
    stdin.on('data', function onData(ch) {
      if (ch === '\r' || ch === '\n' || ch === '\u0004') {
        stdin.setRawMode(false);
        stdin.pause();
        stdin.removeListener('data', onData);
        stderr.write('\n');
        resolve(value);
      } else if (ch === '\u0003') {
        stderr.write('\n');
        process.exit(130);
      } else if (ch === '\u007f' || ch === '\b') {
        value = value.slice(0, -1);
      } else {
        value += ch;
      }
    });
  });
}

const code = await readHidden('Code d\'accès (non affiché) : ');
if (!code.trim()) {
  console.error('Code vide : rien à faire.');
  process.exit(1);
}
if (code.length > 72) {
  console.error('Code trop long (72 caractères au maximum pour bcrypt).');
  process.exit(1);
}
const hash = await bcrypt.hash(code, COST);
process.stdout.write(`${hash}\n`);
