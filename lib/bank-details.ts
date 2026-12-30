/** Placeholder payment accounts for electronic invoices. Replace before going live. */

export type BankAccount = {
  holder: string;
  bank: string;
  accountNumber: string;
  branch?: string;
  /** Name registered on the wallet / account (MoMo, etc.) */
  registeredName?: string;
  channel?: 'bank' | 'momo';
};

export const STORE_BANK_ACCOUNTS: BankAccount[] = [
  {
    holder: 'YOUR_ACCOUNT_NAME',
    bank: 'YOUR_BANK',
    accountNumber: '0000000000',
    channel: 'bank',
  },
  {
    holder: 'YOUR_MOMO_NAME',
    bank: 'MTN',
    accountNumber: '0000000000',
    registeredName: 'YOUR_MOMO_NAME',
    channel: 'momo',
  },
];

export const STORE_INVOICE_ISSUER = {
  brand: 'LANISTER & CO.',
  legalName: 'Lanister & Co.',
  contactName: 'Customer Support',
  addressLines: ['Based in China', 'Serving Ghana, Nigeria & Africa'],
  phones: ['+233 508 433 782', '+233 552 740 897'],
  email: 'kelvinlanister333@gmail.com',
};
