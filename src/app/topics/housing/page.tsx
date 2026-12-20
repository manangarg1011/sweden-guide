import { createTopicMetadata } from '@/lib/seo';
import { HousingClient } from './HousingClient';

export const metadata = createTopicMetadata({
  title: 'Housing in Sweden (2026 Guide)',
  description:
    'First-hand queues, second-hand subleases, Qasa 2026 terms, Private Rental Act rules, buying a bostadsrätt or villa, and scam red flags.',
  path: '/topics/housing',
});

export default function HousingPage() {
  return <HousingClient />;
}