import Container from '@/components/container';
import PostList from '@/components/postList';
import SocialLinks from '@/components/socialLinks';
import TextLink from '@/components/textLink';
import { AUTHOR, BLOGS_URL } from '@/const';
import { getAllPosts } from '@/lib/blog/content';

// While there are only a few posts, home lists them all and the "All posts" link stays hidden.
const LATEST_POSTS = 5;

const HomePage = () => {
  const allPosts = getAllPosts();
  const posts = allPosts.slice(0, LATEST_POSTS);

  return (
    <Container>
      <section className="py-16 sm:py-24">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{AUTHOR.name}</h1>
        <p className="text-link mt-3 text-xl">{AUTHOR.role}</p>
        <p className="text-muted mt-5 max-w-lg leading-7">{AUTHOR.bio}</p>
        <div className="mt-8">
          <SocialLinks />
        </div>
      </section>

      {posts.length > 0 && (
        <section>
          <div className="mb-3 flex items-baseline justify-between">
            <h2 className="text-lg font-semibold tracking-tight">Latest posts</h2>
            {allPosts.length > posts.length && (
              <TextLink href={BLOGS_URL} direction="forward">
                All posts
              </TextLink>
            )}
          </div>
          <PostList posts={posts} />
        </section>
      )}
    </Container>
  );
};

export default HomePage;
