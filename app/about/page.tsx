import type { Metadata } from 'next';
import { AboutPage } from '@/components/about/AboutPage';

export const metadata: Metadata = {
  title: 'About',
  description: 'The whys and hows behind the map',
};

export default function About() {
  return <AboutPage />;
}
