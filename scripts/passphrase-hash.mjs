// Usage: node scripts/passphrase-hash.mjs "NewPassphrase"
// Prints the value to paste into PASSPHRASE_HASH in src/lib/wedding.ts.
const s = (process.argv[2] ?? "").trim().toLowerCase();
if (!s) { console.error('Usage: node scripts/passphrase-hash.mjs "NewPassphrase"'); process.exit(1); }
let a = 0xdeadbeef ^ 7, b = 0x41c6ce57 ^ 7;
for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); }
a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
console.log((4294967296 * (2097151 & b) + (a >>> 0)).toString(36));
