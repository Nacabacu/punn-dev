import { notFound } from 'next/navigation';

import PostForm from '@/components/studio/postForm';
import { renderMarkdown } from '@/lib/blog/render';
import { isDev, readEditablePost } from '@/lib/blog/writer';

interface Params {
  params: Promise<{ slug: string }>;
}

const EditPostPage = async ({ params }: Params) => {
  if (!isDev()) notFound();
  const { slug } = await params;
  const post = readEditablePost(slug);
  if (!post) notFound();

  return (
    <PostForm
      key={slug}
      initialPost={post}
      initialPreview={await renderMarkdown(post.body)}
      mode="update"
    />
  );
};

export default EditPostPage;
