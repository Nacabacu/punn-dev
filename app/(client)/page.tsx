import Link from 'next/link';

import Container from '@/components/container';
import PostList from '@/components/postList';
import SocialLinks from '@/components/socialLinks';
import { AUTHOR, BLOGS_URL } from '@/const';
import { getAllPosts } from '@/lib/blog/content';

const LATEST_POSTS = 3;

const HomePage = () => {
  const posts = getAllPosts().slice(0, LATEST_POSTS);

  return (
    <Container>
      <section className="py-16 sm:py-24">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{AUTHOR.name}</h1>
        <p className="text-link mt-3 text-xl">{AUTHOR.role}</p>
        <p className="text-muted mt-5 max-w-lg leading-7">
          I write about web development, security and the tools I use, plus whatever else interests
          me at the moment.
        </p>
        <div className="mt-8">
          <SocialLinks />
        </div>
      </section>

      {posts.length > 0 && (
        <section>
          <div className="mb-3 flex items-baseline justify-between">
            <h2 className="text-muted font-mono text-sm tracking-wider uppercase">Latest posts</h2>
            <Link href={BLOGS_URL} className="text-link text-sm hover:underline">
              All posts →
            </Link>
          </div>
          <PostList posts={posts} />
        </section>
      )}
    </Container>
  );
};

export default HomePage;
