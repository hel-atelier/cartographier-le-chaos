'use client';

import type { ComponentProps } from 'react';
import { useDecodedHref } from '@/lib/encoded-href';

// An <a> whose href is decoded in the browser (see SocialLink.encodedHref in lib/data/footer.ts).
export function EncodedLink({ encoded, ...rest }: Omit<ComponentProps<'a'>, 'href'> & { encoded: string }) {
  return <a href={useDecodedHref(encoded, '#')} {...rest} />;
}
