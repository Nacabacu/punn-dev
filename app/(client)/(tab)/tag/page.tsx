import { Metadata } from 'next';

import Header from '@/components/header';
import TagChip from '@/components/tagChip';
import { getAllTags } from '@/lib/blog/content';

export const metadata: Metadata = {
  title: 'All Tags',
};

const AllTagsPage = () => {
  const tags = getAllTags();

  return (
    <>
      <Header title="Tags" description="Browse posts by topic." />
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <TagChip key={tag.slug} tag={tag} count={tag.postCount} />
        ))}
      </div>
    </>
  );
};

export default AllTagsPage;
