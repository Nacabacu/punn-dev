import { notFound } from 'next/navigation';

import PostForm from '@/components/studio/postForm';
import { renderMarkdown } from '@/lib/blog/render';
import { isDev, type EditablePost } from '@/lib/blog/writer';

const NewPostPage = async () => {
  if (!isDev()) notFound();

  const post: EditablePost = {
    slug: '',
    title: '',
    ogTitle: '',
    publishedAt: new Date().toISOString(),
    excerpt: '',
    tags: [],
    draft: true,
    body: '',
  };

  // Rendering here (even an empty body) also puts the pipeline's client components (code copy
  // button, mermaid, next/image) into this page's client manifest, which the preview action needs.
  return (
    <PostForm initialPost={post} initialPreview={await renderMarkdown(post.body)} mode="create" />
  );
};

export default NewPostPage;
