import { CONSTANTS, generateSEOMetadata } from '@/lib/seo';

export const metadata = generateSEOMetadata(
  'Kontakt & Support',
  `Kontaktieren Sie den ${CONSTANTS.BRAND_NAME} Support: deutschsprachige Hilfe zu Einrichtung, Paketen und technischen Fragen per WhatsApp und E-Mail.`,
  '/de/contact/'
);

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
