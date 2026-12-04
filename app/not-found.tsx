import type { Metadata } from 'next';
import { NotFoundView } from '@/components/NotFoundView';

export const NOT_FOUND_METADATA: Metadata = { title: 'Lost in the archives', robots: { index: false } };

export const metadata: Metadata = NOT_FOUND_METADATA;

export default function NotFound() {
  return <NotFoundView />;
}
