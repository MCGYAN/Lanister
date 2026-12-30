import { readdirSync, readFileSync, statSync, writeFileSync } from 'fs';
import { extname, join } from 'path';

const ROOT = process.cwd();
const SKIP = new Set(['node_modules', '.next', '.git']);
const EXTS = new Set(['.ts', '.tsx']);

const PHRASES = [
  ['Ask Store', 'Ask us'],
  ['WhatsApp Store', 'WhatsApp us'],
  ['Waiting for Store to confirm', 'Waiting for confirmation'],
  ['Payment marked as sent. Waiting for Store to confirm on the dashboard.', 'Payment marked as sent. Waiting for confirmation.'],
  ['what Store sets', 'what we set'],
  ['Ask Store for a fresh one', 'Ask us for a fresh one'],
  ['Could not tell Store about your payment.', 'Could not tell us about your payment.'],
  ['Store will confirm', 'We will confirm'],
  ['Proof that Store received your money.', 'Proof that payment was received.'],
  ['After Store confirms your payment', 'After payment is confirmed'],
  ['after Store confirms your money', 'after payment is confirmed'],
  ['Loop in partners or family who co-sign big buys so everyone sees the same Store listings.', 'Share saved products with people helping you buy.'],
  ['the Store', 'Lanister & Co.'],
  ['Invite friends to Store', 'Invite friends to Lanister & Co.'],
  ['your bill at Store', 'your bill'],
  ['Store will call you', 'We will call you'],
  ['Contact Store before', 'Contact us before'],
  ['Store gift cards', 'Lanister & Co. gift cards'],
  ['sent the invoice amount to Store.', 'sent the invoice amount.'],
  ['Notifying Store…', 'Sending…'],
  ['Complete your Store order securely.', 'Complete your order securely.'],
  ['Store has been notified', 'We have been notified'],
  ['message Store', 'message us'],
  ['Message Store', 'Message us'],
  ['Store is confirming', 'We are confirming'],
  ['Store will start sourcing', 'We will start sourcing'],
  ['Store is locking', 'We are preparing'],
  ['Store will mark', 'We will mark'],
  ['while Store confirms', 'while we confirm'],
  ['Store will move', 'We will move'],
  ['when Store locks', 'when the rate is locked'],
  ['Store is sending', 'We are sending'],
  ['Official Store RMB desk rate', 'Official Lanister & Co. RMB desk rate'],
  ["matches Store's WhatsApp", "matches the Lanister & Co. WhatsApp"],
  ['Store. Buy RMB', 'Lanister & Co. Buy RMB'],
  ['Store confirms full payment', 'Lanister & Co. confirms full payment'],
  ['Store creates the permanent', 'The system creates the permanent'],
  ["Store only needs this", 'This storefront only needs this'],
];

function walk(dir, files = []) {
  for (const name of readdirSync(dir)) {
    if (SKIP.has(name)) continue;
    const path = join(dir, name);
    const stat = statSync(path);
    if (stat.isDirectory()) walk(path, files);
    else if (EXTS.has(extname(name))) files.push(path);
  }
  return files;
}

let changed = 0;
for (const file of walk(join(ROOT, 'app')).concat(walk(join(ROOT, 'components')), walk(join(ROOT, 'lib')))) {
  let text = readFileSync(file, 'utf8');
  const original = text;
  for (const [from, to] of PHRASES) text = text.split(from).join(to);
  if (text !== original) {
    writeFileSync(file, text);
    changed++;
    console.log(file.replace(ROOT + '\\', '').replace(ROOT + '/', ''));
  }
}
console.log('updated', changed);
