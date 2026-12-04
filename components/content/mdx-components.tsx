import type { ComponentProps } from 'react';
import Link from 'next/link';
import { publicAsset } from '@/lib/media';

// Element overrides for MDX bodies. Images written as ![alt](/media/…) point into public/; this
// adds the GitHub Pages prefix in that build.
function MdxImage({ src, alt, ...rest }: ComponentProps<'img'>) {
  const url = typeof src === 'string' && src.startsWith('/') ? publicAsset(src) : src;
  // eslint-disable-next-line @next/next/no-img-element -- MDX images have no known size at build time
  return <img src={url} alt={alt ?? ''} loading="lazy" {...rest} />;
}

// Site links ([text](/books/aquamarine)) go through next/link: client navigation, and the Pages
// prefix in that build.
function MdxLink({ href, ...rest }: ComponentProps<'a'>) {
  if (typeof href === 'string' && href.startsWith('/') && !href.startsWith('//'))
    return <Link href={href} {...rest} />;
  return <a href={href} {...rest} />;
}

export const mdxComponents = {
  img: MdxImage,
  a: MdxLink,
};
