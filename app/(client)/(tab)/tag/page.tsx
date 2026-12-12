import { Metadata } from 'next';

import Header from '@/components/header';
import TagButton from '@/components/tagButton';
import { getAllTags } from '@/lib/blog/content';

export const metadata: Metadata = {
  title: 'All Tags',
};

const AllTagsPage = () => {
  const tags = getAllTags();

  return (
    <>
      <Header title="All Tags" />
      <div className="flex flex-wrap justify-center gap-y-2">
        {tags.map((tag) => (
          <TagButton
            className="inline-block text-nowrap"
            key={tag.slug}
            name={tag.name}
            slug={tag.slug}
            count={tag.postCount}
          />
        ))}
      </div>
    </>
  );
};

export default AllTagsPage;
