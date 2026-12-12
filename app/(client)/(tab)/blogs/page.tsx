import { Metadata } from 'next';

import Header from '@/components/header';
import PostList from '@/components/postList';
import { getAllPosts } from '@/lib/blog/content';
import type { PostMeta } from '@/lib/blog/types';

export const metadata: Metadata = {
  title: 'Blogs',
};

const groupByYear = (posts: PostMeta[]) =>
  posts.reduce<Map<number, PostMeta[]>>((groups, post) => {
    const year = new Date(post.publishedAt).getFullYear();
    groups.set(year, [...(groups.get(year) ?? []), post]);
    return groups;
  }, new Map());

const BlogsPage = () => {
  const posts = getAllPosts();

  return (
    <>
      <Header title="Blog" description={`${posts.length} posts on code, tools and life.`} />
      <div className="flex flex-col gap-10">
        {[...groupByYear(posts)].map(([year, yearPosts]) => (
          <section key={year}>
            <h2 className="text-muted mb-2 font-mono text-sm">{year}</h2>
            <PostList posts={yearPosts} />
          </section>
        ))}
      </div>
    </>
  );
};

export default BlogsPage;
