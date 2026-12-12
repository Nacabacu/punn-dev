import Link from 'next/link';

import { TAG_URL } from '@/const';
import type { Tag } from '@/lib/blog/types';

interface TagChipProps {
  tag: Tag;
  count?: number;
}

const TagChip = ({ tag, count }: TagChipProps) => (
  <Link
    href={`${TAG_URL}/${tag.slug}`}
    title={`Posts tagged ${tag.name}`}
    className="border-border text-muted hover:border-accent hover:text-link inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-xs lowercase transition-colors"
  >
    #{tag.name}
    {count !== undefined && <span className="opacity-60">{count}</span>}
  </Link>
);

export default TagChip;
