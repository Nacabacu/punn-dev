import type { ComponentPropsWithoutRef } from 'react';

export interface HeadingProps extends ComponentPropsWithoutRef<'h2'> {
  as: 'h2' | 'h3' | 'h4';
}

const Heading = ({ as: Tag, id, children, className, ...props }: HeadingProps) => (
  <Tag id={id} className={`group scroll-mt-24 ${className ?? ''}`} {...props}>
    {children}
    {id && (
      <a
        href={`#${id}`}
        aria-label="Link to this section"
        className="heading-anchor ml-2 no-underline opacity-0 transition-opacity group-hover:opacity-100"
      >
        #
      </a>
    )}
  </Tag>
);

export default Heading;
