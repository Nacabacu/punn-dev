import { TAG_URL } from '@/const';
import Link from 'next/link';

interface TagProps {
  name: string;
  slug?: string;
  count?: number;
  className?: string;
}

const TagButton = ({ name, slug, count, className }: TagProps) => {
  const formatText = () => {
    return count ? `#${name} (${count})` : `#${name}`;
  };
  const baseStyle =
    'mr-2 rounded border border-primary p-1 text-sm lowercase dark:border-primaryDark';

  if (!slug) return <span className={baseStyle}>{formatText()}</span>;

  return (
    <Link href={`${TAG_URL}/${slug}`} title={`Tag ${name}`}>
      <span
        className={`${baseStyle} ${className} transition-background-color hover:bg-primary dark:hover:bg-primaryDark hover:text-white`}
      >
        {formatText()}
      </span>
    </Link>
  );
};

export default TagButton;
