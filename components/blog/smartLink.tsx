import Link from 'next/link';
import type { ComponentPropsWithoutRef } from 'react';

const isInternal = (href: string) => href.startsWith('/') || href.startsWith('#');

const SmartLink = ({ href = '', children, ...props }: ComponentPropsWithoutRef<'a'>) => {
  if (isInternal(href)) {
    return (
      <Link href={href} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
    </a>
  );
};

export default SmartLink;
