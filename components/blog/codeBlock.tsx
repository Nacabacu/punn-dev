import type { ComponentPropsWithoutRef } from 'react';

import CopyCodeButton from './copyCodeButton';

interface CodeBlockProps extends ComponentPropsWithoutRef<'pre'> {
  'data-title'?: string;
  'data-language'?: string;
}

const CodeBlock = ({ children, ...props }: CodeBlockProps) => {
  const title = props['data-title'];

  return (
    <figure className="code-block not-prose">
      {title && <figcaption className="code-block-title">{title}</figcaption>}
      <div className="relative">
        <pre {...props}>{children}</pre>
        <CopyCodeButton />
      </div>
    </figure>
  );
};

export default CodeBlock;
