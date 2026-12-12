import Image from 'next/image';
import type { ComponentPropsWithoutRef } from 'react';

const BlogImage = ({ src, alt = '', width, height }: ComponentPropsWithoutRef<'img'>) => {
  if (typeof src !== 'string') return null;

  if (width && height) {
    return (
      <Image
        src={src}
        alt={alt}
        width={Number(width)}
        height={Number(height)}
        sizes="(min-width: 768px) 672px, 100vw"
        className="mx-auto h-auto rounded-lg"
      />
    );
  }

  // Remote images or images without a known size: plain lazy <img>.
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} loading="lazy" className="mx-auto rounded-lg" />;
};

export default BlogImage;
