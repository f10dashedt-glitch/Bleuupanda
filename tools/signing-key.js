/* Moves the signing key out of GitHub without ever showing it. The password comes from KEY_BACKUP_PASSWORD, never from the command line.
   node tools/signing-key.js lock   key.keystore key.locked     (GitHub Actions, "Save the signing key")
   node tools/signing-key.js unlock key.locked my-folder        (your computer: asks the password, writes the key and its base64 text) */
'use strict';
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const derive = (pass, salt) => crypto.scryptSync(pass, salt, 32, { N: 1 << 17, r: 8, p: 1, maxmem: 256 * 1024 * 1024 });
function lock(data, pass) { if (!pass || pass.length < 16) throw new Error('The password needs 16 characters or more'); const salt = crypto.randomBytes(16), iv = crypto.randomBytes(12), c = crypto.createCipheriv('aes-256-gcm', derive(pass, salt), iv), body = Buffer.concat([c.update(data), c.final()]); return Buffer.concat([salt, iv, c.getAuthTag(), body]); }
function unlock(b, pass) { const d = crypto.createDecipheriv('aes-256-gcm', derive(pass, b.subarray(0, 16)), b.subarray(16, 28)); d.setAuthTag(b.subarray(28, 44)); try { return Buffer.concat([d.update(b.subarray(44)), d.final()]); } catch (e) { throw new Error('Wrong password, or damaged file'); } }
const ask = () => new Promise((yes) => { if (process.env.KEY_BACKUP_PASSWORD) return yes(process.env.KEY_BACKUP_PASSWORD); const rl = require('readline').createInterface({ input: process.stdin, output: process.stdout, terminal: true }); rl.question('Password (not shown): ', (a) => { rl.close(); console.log(''); yes(a.trim()); }); rl._writeToOutput = () => {}; });
if (require.main === module) (async () => {
  const [what, from, to] = process.argv.slice(2);
  if (what === 'lock' && from && to) fs.writeFileSync(to, lock(fs.readFileSync(from), process.env.KEY_BACKUP_PASSWORD));
  else if (what === 'unlock' && from && to) {
    const dir = path.resolve(to), repo = path.resolve(__dirname, '..'); if ((dir + path.sep).startsWith(repo + path.sep)) throw new Error('Choose a folder outside the project: the key must never be in the repository');
    const key = unlock(fs.readFileSync(from), await ask()); fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'bleupanda.keystore'), key, { flag: 'wx' }); fs.writeFileSync(path.join(dir, 'ANDROID_KEYSTORE_BASE64.txt'), key.toString('base64'), { flag: 'wx' }); console.log(`Written in ${dir}: bleupanda.keystore (keep it safe) and ANDROID_KEYSTORE_BASE64.txt (paste it in the GitHub secret, then delete this file)`);
  } else throw new Error('lock <key> <file>, or unlock <file> <folder>');
})().catch((e) => { console.error(e.message); process.exit(1); });
module.exports = { lock, unlock };
