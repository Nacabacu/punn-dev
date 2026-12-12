import { Metadata } from 'next';

import BlogCard from '@/components/blogCard';
import Header from '@/components/header';
import { getAllPosts } from '@/lib/blog/content';

export const metadata: Metadata = {
  title: 'Blogs',
};

const BlogsPage = () => {
  const posts = getAllPosts();

  return (
    <>
      <Header title="Blogs" />
      <div className="flex w-full flex-col gap-4">
        {posts.map((post) => (
          <BlogCard key={post.slug} post={post} />
        ))}
      </div>
    </>
  );
};

export default BlogsPage;
