// Запускає всі tests/*.test.mjs на Node 20+ на будь-якій оболонці.
// Чому не `node --test tests/*.test.mjs`: на POSIX зірочку розкриває sh, а
// на Windows cmd.exe її не розкриває і Node 20 теж; `node --test tests` на
// Node 24 не приймає теку («Cannot find module .../tests»). Тому список
// файлів збираємо самі через readdirSync і передаємо явні шляхи.
import { readdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dir = join(root, 'tests');
const files = readdirSync(dir)
  .filter((name) => name.endsWith('.test.mjs'))
  .sort()
  .map((name) => join(dir, name));

if (files.length === 0) {
  console.error('не знайдено жодного tests/*.test.mjs');
  process.exit(1);
}

const result = spawnSync(process.execPath, ['--test', ...files], { stdio: 'inherit' });
process.exit(result.status ?? 1);
