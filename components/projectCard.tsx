import { faGithub } from '@fortawesome/free-brands-svg-icons';
import { faArrowUpRightFromSquare } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import type { PrivateProject, Project, PublicProject } from '@/lib/blog/types';

import ThemedImage from './themedImage';
import { YouAreHereDialog, YouAreHereTrigger } from './youAreHere';

const CARD = 'border-border bg-surface group overflow-hidden rounded-xl border';
const ICON_LINK =
  'hover:text-link -m-2 grid size-10 place-items-center rounded-md transition-colors';

const Screenshot = ({ project, zoom }: { project: Project; zoom?: boolean }) => (
  <div className="overflow-hidden">
    <ThemedImage
      src={project.image}
      alt=""
      width={1280}
      height={800}
      sizes="(min-width: 640px) 320px, 100vw"
      className={
        zoom
          ? 'aspect-[16/10] object-cover object-top transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100'
          : 'aspect-[16/10] object-cover object-top'
      }
    />
  </div>
);

const PublicCard = ({ project }: { project: PublicProject }) => (
  <article className={CARD}>
    {project.isThisSite ? (
      <YouAreHereTrigger className="block w-full" label={`Visit ${project.name}`}>
        <Screenshot project={project} zoom />
        <span className="sr-only">Visit {project.name}</span>
      </YouAreHereTrigger>
    ) : (
      <a
        href={project.url}
        data-track="project_link_clicked"
        data-track-project={project.name}
        data-track-target="site"
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={-1}
        aria-hidden
        className="block"
      >
        <Screenshot project={project} zoom />
      </a>
    )}
    <div className="flex items-start justify-between gap-4 p-4">
      <div>
        <h3 className="font-medium">{project.name}</h3>
        <p className="text-muted mt-1 text-sm">{project.description}</p>
      </div>
      <div className="text-muted flex gap-3">
        {project.isThisSite ? (
          <YouAreHereTrigger className={ICON_LINK} label={`Visit ${project.name}`}>
            <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
            <span className="sr-only">Visit {project.name}</span>
          </YouAreHereTrigger>
        ) : (
          <a
            href={project.url}
            data-track="project_link_clicked"
            data-track-project={project.name}
            data-track-target="site"
            target="_blank"
            rel="noopener noreferrer"
            title={`Visit ${project.name}`}
            className={ICON_LINK}
          >
            <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
            <span className="sr-only">Visit {project.name}</span>
          </a>
        )}
        <a
          href={project.githubUrl}
          data-track="project_link_clicked"
          data-track-project={project.name}
          data-track-target="source"
          target="_blank"
          rel="noopener noreferrer"
          title={`${project.name} source on GitHub`}
          className={ICON_LINK}
        >
          <FontAwesomeIcon icon={faGithub} />
          <span className="sr-only">{project.name} source on GitHub</span>
        </a>
      </div>
    </div>
    {project.isThisSite && <YouAreHereDialog />}
  </article>
);

/** Closed source: a description only, nothing to click. */
const PrivateCard = ({ project }: { project: PrivateProject }) => (
  <article className={CARD}>
    <Screenshot project={project} />
    <div className="p-4">
      <h3 className="font-medium">{project.name}</h3>
      <p className="text-muted mt-1 text-sm">{project.description}</p>
    </div>
  </article>
);

const ProjectCard = ({ project }: { project: Project }) =>
  project.visibility === 'private' ? (
    <PrivateCard project={project} />
  ) : (
    <PublicCard project={project} />
  );

export default ProjectCard;
