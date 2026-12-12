import { Metadata } from 'next';

import Header from '@/components/header';
import PostList from '@/components/postList';
import { getAllPosts } from '@/lib/blog/content';
import type { PostMeta } from '@/lib/blog/types';
import { yearOf } from '@/utils/date';

export const metadata: Metadata = {
  title: 'Blog',
};

const groupByYear = (posts: PostMeta[]) =>
  posts.reduce<Map<number, PostMeta[]>>((groups, post) => {
    const year = yearOf(post.publishedAt);
    groups.set(year, [...(groups.get(year) ?? []), post]);
    return groups;
  }, new Map());

const BlogsPage = () => {
  const posts = getAllPosts();

  return (
    <>
      <Header title="Blog" />
      <div className="flex flex-col gap-10">
        {[...groupByYear(posts)].map(([year, yearPosts]) => (
          <section key={year}>
            <h2 className="text-muted mb-2 font-mono text-sm font-medium">{year}</h2>
            <PostList posts={yearPosts} dateFormat="dayMonth" />
          </section>
        ))}
      </div>
    </>
  );
};

export default BlogsPage;
