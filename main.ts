import { mkdirSync, writeFileSync } from "node:fs";

// Name the Robot Band — one funny robot band name plus a few words on
// its hit song, under 200 characters.
const entry =
  "Definitely Not Three Roombas in a Trench Coat — hit single: 'Bump Into the Wall (Again)'";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only whitespace. Refuse to write anything that fails it.
if (entry.length < 1 || entry.length > 200 || !entry.trim()) {
  throw new Error(`Entry is ${entry.length} chars; must be 1-200 non-blank chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote ${entry.length} chars to /output/entry.txt`);
