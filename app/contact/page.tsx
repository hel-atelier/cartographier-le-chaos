import type { Metadata } from 'next';
import { ContactPage } from '@/components/contact/ContactPage';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'The eccentric behind the map',
};

export default function Contact() {
  return <ContactPage />;
}
