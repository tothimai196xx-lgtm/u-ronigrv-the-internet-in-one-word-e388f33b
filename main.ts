// The Internet in One Word — entry program.
//
// Writes the single-word entry to /output/entry.txt, exactly as the kit
// specifies: UTF-8 text, 1-30 characters, one word, nothing else.
// No trailing newline: the file is byte-for-byte the word itself.
import { mkdirSync, writeFileSync } from 'node:fs';

const WORD = 'groupchat';

// Guard the gate before writing: the entry must be exactly one word,
// 1-30 characters, not only whitespace. Fail loudly instead of writing
// an invalid entry.
if (!/^\S{1,30}$/.test(WORD)) {
  throw new Error(`Invalid entry word: ${JSON.stringify(WORD)}`);
}

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', WORD, 'utf8');
