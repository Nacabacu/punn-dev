import { faPlus } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { getAllPosts } from '@/lib/blog/content';
import { isDev } from '@/lib/blog/writer';
import { formatDate } from '@/utils/date';

/** Every post, drafts included (the studio only runs in development, where drafts are loaded). */
const StudioPage = () => {
  if (!isDev()) notFound();
  const posts = getAllPosts();

  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Posts</h1>
        <Link
          href="/studio/new"
          className="bg-accent text-accent-fg flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium"
        >
          <FontAwesomeIcon icon={faPlus} />
          New post
        </Link>
      </div>
      {posts.length === 0 ? (
        <p className="text-muted">No posts yet.</p>
      ) : (
        <ul className="border-border divide-border divide-y rounded-lg border">
          {posts.map((post) => (
            <li key={post.slug} className="flex items-center gap-4 px-4 py-3">
              <div className="min-w-0 flex-1">
                <Link href={`/studio/${post.slug}`} className="font-medium hover:underline">
                  {post.title}
                </Link>
                <div className="text-muted mt-0.5 font-mono text-xs">{post.slug}</div>
              </div>
              {post.draft && (
                <span className="bg-accent-soft text-accent rounded-full px-2 py-0.5 text-xs font-medium">
                  Draft
                </span>
              )}
              <time dateTime={post.publishedAt} className="text-muted shrink-0 text-sm">
                {formatDate(post.publishedAt)}
              </time>
              <Link
                href={`/blog/${post.slug}`}
                className="text-link shrink-0 text-sm hover:underline"
                target="_blank"
              >
                View
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
};

export default StudioPage;
