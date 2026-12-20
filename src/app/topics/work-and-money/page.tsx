import { createTopicMetadata } from '@/lib/seo';
import { WorkAndMoneyClient } from './WorkAndMoneyClient';

export const metadata = createTopicMetadata({
  title: 'Work & Money in Sweden (2026 Guide)',
  description:
    'Swedish banks, BankID, Swish, lönespecifikation payslip simulator, 2026 ISK tax calculator (SEK 300,000 limit), and A-kassa estimator.',
  path: '/topics/work-and-money',
});

export default function WorkAndMoneyPage() {
  return <WorkAndMoneyClient />;
}