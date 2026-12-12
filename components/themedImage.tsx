import clsx from 'clsx';
import Image, { type ImageProps } from 'next/image';

import type { ThemedSrc } from '@/lib/blog/types';

type ThemedImageProps = Omit<ImageProps, 'src'> & { src: ThemedSrc };

const THEME = '{theme}';

/**
 * A `next/image` that swaps with the site theme when its path contains `{theme}`.
 * Both images are in the page, and CSS hides one. Keep the default lazy loading: a hidden lazy
 * image is never fetched, while `preload` or `loading="eager"` would fetch both.
 */
const ThemedImage = ({ src, className, alt, ...props }: ThemedImageProps) => {
  if (!src.includes(THEME)) return <Image src={src} alt={alt} className={className} {...props} />;
  return (
    <>
      <Image
        src={src.replace(THEME, 'light')}
        alt={alt}
        className={clsx(className, 'dark:hidden')}
        {...props}
      />
      <Image
        src={src.replace(THEME, 'dark')}
        alt={alt}
        className={clsx(className, 'hidden dark:block')}
        {...props}
      />
    </>
  );
};

export default ThemedImage;
