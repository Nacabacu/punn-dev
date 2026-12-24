'use client';

import { faCopy } from '@fortawesome/free-regular-svg-icons';
import { faCheck } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useRef, useState } from 'react';

const RESET_MS = 2000;

/** Copies the text of the sibling <pre>, so the code is not duplicated in the HTML payload. */
const CopyCodeButton = () => {
  const ref = useRef<HTMLButtonElement>(null);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const code = ref.current?.parentElement?.querySelector('pre code')?.textContent;
    if (!code) return;
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), RESET_MS);
  };

  return (
    <button
      ref={ref}
      type="button"
      onClick={handleCopy}
      data-track="code_copied"
      className="code-block-copy"
      title={copied ? 'Copied' : 'Copy to clipboard'}
      aria-label={copied ? 'Copied' : 'Copy to clipboard'}
    >
      <FontAwesomeIcon icon={copied ? faCheck : faCopy} />
    </button>
  );
};

export default CopyCodeButton;
