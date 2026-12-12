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
      <Header title="Projects" description="Things I have built." />
      <div className="grid gap-5 sm:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </>
  );
};

export default ProjectPage;
