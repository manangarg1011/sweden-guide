import type { Metadata } from 'next';
import { createTopicMetadata } from '@/lib/seo';
import BankingBankIdSwishClient from './BankingBankIdSwishClient';

export const metadata: Metadata = createTopicMetadata({
  title: 'Banking, BankID & Swish in Sweden (2026 Guide) — Nowyouknow',
  description:
    'How Swedish bank accounts, Mobile BankID, SverigeID, and Swish work together—setup order, 2026 safety features, Riksbank cash advice, and scams to avoid.',
  path: '/topics/banking-bankid-swish',
});

export default function BankingBankIdSwishPage() {
  return <BankingBankIdSwishClient />;
}