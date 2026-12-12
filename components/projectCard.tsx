import { faGithub } from '@fortawesome/free-brands-svg-icons';
import { faArrowUpRightFromSquare } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Image from 'next/image';

import type { Project } from '@/lib/blog/types';

const ProjectCard = ({ project }: { project: Project }) => (
  <article className="border-border bg-surface group overflow-hidden rounded-xl border">
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className="block overflow-hidden"
    >
      <Image
        src={project.image}
        alt={project.name}
        width={1280}
        height={768}
        sizes="(min-width: 640px) 320px, 100vw"
        className="aspect-[5/3] object-cover transition-transform duration-300 group-hover:scale-[1.02]"
      />
    </a>
    <div className="flex items-start justify-between gap-4 p-4">
      <div>
        <h2 className="font-medium">{project.name}</h2>
        <p className="text-muted mt-1 text-sm">{project.description}</p>
      </div>
      <div className="text-muted flex gap-3">
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          title="Visit"
          className="hover:text-accent"
        >
          <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
        </a>
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          title="Source"
          className="hover:text-accent"
        >
          <FontAwesomeIcon icon={faGithub} />
        </a>
      </div>
    </div>
  </article>
);

export default ProjectCard;
