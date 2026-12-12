import { faArrowLeft, faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Link from 'next/link';
import type { ReactNode } from 'react';

interface TextLinkProps {
  href: string;
  children: ReactNode;
  /** Which way the link goes: back to a list, or on to more. */
  direction: 'back' | 'forward';
}

/** The one style for "All posts"-type navigation links, used on home and on articles. */
const TextLink = ({ href, children, direction }: TextLinkProps) => (
  <Link
    href={href}
    className="text-link inline-flex items-center gap-1.5 py-1 text-sm underline-offset-4 hover:underline"
  >
    {direction === 'back' && <FontAwesomeIcon icon={faArrowLeft} className="size-3" />}
    {children}
    {direction === 'forward' && <FontAwesomeIcon icon={faArrowRight} className="size-3" />}
  </Link>
);

export default TextLink;
