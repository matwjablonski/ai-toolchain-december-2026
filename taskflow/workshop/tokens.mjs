import { readFileSync } from 'node:fs';
import { getEncoding } from 'js-tiktoken';

const encoding = getEncoding('cl100k_base');
if (process.argv.length < 3) throw new Error('Podaj ścieżkę do pliku.');
for (const path of process.argv.slice(2)) {
  const text = readFileSync(path, 'utf8').replace(/\r\n/g, '\n').trimEnd();
  console.log(path, 'cl100k_base', encoding.encode(text, [], []).length);
}
