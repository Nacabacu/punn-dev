import { Metadata } from 'next';

import Header from '@/components/header';
import ProjectCard from '@/components/projectCard';
import { getAllProjects } from '@/lib/blog/content';

export const metadata: Metadata = {
  title: 'Projects',
};

const ProjectPage = () => {
  const projects = getAllProjects();

  return (
    <>
      <Header title="Projects" />
      <div className="grid w-full grid-cols-1 gap-4">
        {projects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </>
  );
};

export default ProjectPage;
