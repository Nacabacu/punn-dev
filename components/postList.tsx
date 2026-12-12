import Link from 'next/link';

import { BLOG_URL } from '@/const';
import type { PostMeta } from '@/lib/blog/types';
import { formatDate } from '@/utils/date';

interface PostListProps {
  posts: PostMeta[];
  showExcerpt?: boolean;
}

const PostList = ({ posts, showExcerpt = true }: PostListProps) => (
  <ul className="-mx-3 flex flex-col">
    {posts.map((post) => (
      <li key={post.slug}>
        <Link
          href={`${BLOG_URL}/${post.slug}`}
          className="group hover:bg-surface flex flex-col gap-1 rounded-lg px-3 py-3 transition-colors sm:flex-row sm:gap-6"
        >
          <time
            dateTime={post.publishedAt}
            className="text-muted shrink-0 pt-0.5 font-mono text-sm sm:w-28"
          >
            {formatDate(post.publishedAt)}
          </time>
          <div className="min-w-0">
            <h2 className="group-hover:text-link font-medium text-pretty transition-colors">
              {post.title}
              {post.draft && (
                <span className="bg-accent-soft text-link ml-2 rounded px-1.5 py-0.5 align-middle font-mono text-[10px] uppercase">
                  draft
                </span>
              )}
            </h2>
            {showExcerpt && post.excerpt && (
              <p className="text-muted mt-1 line-clamp-2 text-sm">{post.excerpt}</p>
            )}
          </div>
        </Link>
      </li>
    ))}
  </ul>
);

export default PostList;
