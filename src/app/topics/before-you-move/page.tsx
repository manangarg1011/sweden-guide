import { createTopicMetadata } from '@/lib/seo';
import { BeforeYouMoveClient } from './BeforeYouMoveClient';

export const metadata = createTopicMetadata({
  title: 'Before You Move to Sweden (2026 Checklist)',
  description:
    'Permits, passport validity, apostilled documents, temporary housing, and a pre-departure checklist for both Non-EU/EEA and EU/EEA newcomers.',
  path: '/topics/before-you-move',
});

export default function BeforeYouMovePage() {
  return <BeforeYouMoveClient />;
}