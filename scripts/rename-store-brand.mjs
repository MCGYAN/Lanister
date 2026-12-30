import { readFileSync, writeFileSync } from 'fs';

const files = [
  'lib/notifications.ts',
  'lib/mark-shipping-payment-sent.ts',
  'lib/auth-email-templates.ts',
  'lib/exchange-corridors.ts',
  'components/StoreFooter.tsx',
  'components/admin/BuyRmbRateCard.tsx',
  'app/admin/login/page.tsx',
  'app/admin/layout.tsx',
  'app/admin/exchange/page.tsx',
  'app/admin/test-sms/actions.ts',
  'app/(store)/account/FinancialDocuments.tsx',
  'scripts/update-auth-email-templates.mjs',
];

const replacements = [
  [/your Store account/g, 'your Lanister & Co. account'],
  [/the Store account/g, 'the Lanister & Co. account'],
  [/Check the Store account/g, 'Check the Lanister & Co. account'],
  [/from Store\./g, 'from Lanister & Co.'],
  [/Confirm your Store account/g, 'Confirm your Lanister & Co. account'],
  [/Hi from Store/g, 'Hi from Lanister & Co.'],
  [/Reset your Store password/g, 'Reset your Lanister & Co. password'],
  [/Your Store sign-in link/g, 'Your Lanister & Co. sign-in link'],
  [/Sign in to Store/g, 'Sign in to Lanister & Co.'],
  [/Confirm your new Store email/g, 'Confirm your new Lanister & Co. email'],
  [/email for Store/g, 'email for Lanister & Co.'],
  [/You are invited to Store/g, 'You are invited to Lanister & Co.'],
  [/create a Store account/g, 'create a Lanister & Co. account'],
  [/color:#64748b;">Store<\/p>/g, 'color:#64748b;">Lanister &amp; Co.</p>'],
  [/\|\| 'Store'/g, "|| 'Lanister & Co.'"],
  [/holder: 'Store'/g, "holder: 'Lanister & Co.'"],
  [/alt="Store"/g, 'alt="Lanister & Co."'],
  [/<h3 className="font-bold text-lg mb-4">Store<\/h3>/g, '<h3 className="font-bold text-lg mb-4">Lanister &amp; Co.</h3>'],
  [/SMS_SENDER_ID \|\| 'Store'/g, "SMS_SENDER_ID || 'LanisterCo'"],
];

for (const file of files) {
  let text = readFileSync(file, 'utf8');
  const original = text;
  for (const [pattern, value] of replacements) text = text.replace(pattern, value);
  if (text !== original) {
    writeFileSync(file, text);
    console.log('updated', file);
  }
}
