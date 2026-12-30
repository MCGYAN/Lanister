import { pageMetadata } from '@/lib/page-metadata';
import RequestSourcingClient from './RequestSourcingClient';

export const metadata = pageMetadata('request-sourcing', { path: '/request-sourcing' });

export default function RequestSourcingPage() {
  return <RequestSourcingClient />;
}
