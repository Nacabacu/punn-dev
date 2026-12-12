import { Metadata } from 'next';
import type { ReactNode } from 'react';

import Header from '@/components/header';
import ProjectCard from '@/components/projectCard';
import { getAllProjects } from '@/lib/blog/content';
import type { Project } from '@/lib/blog/types';

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Things Punn has built, open source and private.',
};

const Section = ({
  id,
  title,
  description,
  projects,
}: {
  id: string;
  title: string;
  description: ReactNode;
  projects: Project[];
}) =>
  projects.length > 0 && (
    <section aria-labelledby={id} className="mb-14 last:mb-0">
      <h2 id={id} className="text-lg font-semibold tracking-tight">
        {title}
      </h2>
      <p className="text-muted mt-1 mb-5 text-sm">{description}</p>
      <div className="grid gap-5 sm:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </section>
  );

const ProjectPage = () => {
  const projects = getAllProjects();

  return (
    <>
      <Header title="Projects" description="Things I have built." />
      <Section
        id="public"
        title="Public"
        description="Live, with the source on GitHub."
        projects={projects.filter((project) => project.visibility === 'public')}
      />
      <Section
        id="private"
        title="Private"
        description="Apps I use but don't publish."
        projects={projects.filter((project) => project.visibility === 'private')}
      />
    </>
  );
};

export default ProjectPage;
