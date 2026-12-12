import { BLOG_URL } from '@/const';
import { PostMeta } from '@/lib/blog/types';
import { formatDate } from '@/utils/date';
import Link from 'next/link';

interface BlogCardProps {
  post: PostMeta;
}

const BlogCard = ({ post }: BlogCardProps) => {
  return (
    <div className="flex gap-3">
      <time
        dateTime={post.publishedAt}
        className="text-primary dark:text-primaryDark min-w-24 text-sm leading-7"
      >
        {formatDate(post.publishedAt)}
      </time>
      <Link href={`${BLOG_URL}/${post.slug}`}>
        <h2 className="hover:text-primary dark:hover:text-primaryDark text-lg">{post.title}</h2>
      </Link>
    </div>
  );
};

export default BlogCard;
