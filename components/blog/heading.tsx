import type { ComponentPropsWithoutRef } from 'react';

export interface HeadingProps extends ComponentPropsWithoutRef<'h2'> {
  as: 'h2' | 'h3' | 'h4';
}

/**
 * The "#" anchor shows on hover and on keyboard focus, so a tabbed-to link is never invisible.
 * The glyph is hidden from screen readers; the link is named by its aria-label.
 */
const Heading = ({ as: Tag, id, children, className, ...props }: HeadingProps) => (
  <Tag id={id} className={`group scroll-mt-24 ${className ?? ''}`} {...props}>
    {children}
    {id && (
      <a
        href={`#${id}`}
        aria-label="Link to this section"
        className="heading-anchor ml-2 no-underline opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100"
      >
        <span aria-hidden>#</span>
      </a>
    )}
  </Tag>
);

export default Heading;
