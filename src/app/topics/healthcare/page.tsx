import { createTopicMetadata } from '@/lib/seo';
import { HealthcareClient } from './HealthcareClient';

export const metadata = createTopicMetadata({
  title: 'Healthcare in Sweden (2026 Guide)',
  description:
    'How 1177, vårdcentral clinics, prescriptions, dental care, and high-cost protection caps (SEK 1,450 outpatient, SEK 3,800 medicine in 2026) work.',
  path: '/topics/healthcare',
});

export default function HealthcarePage() {
  return <HealthcareClient />;
}