import { faGithub, faInstagram, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { AUTHOR } from '@/const';

const LINKS = [
  { label: 'GitHub', url: AUTHOR.github, icon: faGithub },
  { label: 'LinkedIn', url: AUTHOR.linkedin, icon: faLinkedin },
  { label: 'Instagram', url: AUTHOR.instagram, icon: faInstagram },
  { label: 'Email', url: `mailto:${AUTHOR.email}`, icon: faEnvelope },
];

const SocialLinks = () => (
  <ul className="flex gap-2">
    {LINKS.map(({ label, url, icon }) => (
      <li key={label}>
        <a
          href={url}
          title={label}
          aria-label={label}
          target={url.startsWith('mailto:') ? undefined : '_blank'}
          rel="noopener noreferrer"
          className="border-border text-muted hover:border-accent hover:text-accent grid size-10 place-items-center rounded-full border text-lg transition-colors"
        >
          <FontAwesomeIcon icon={icon} />
        </a>
      </li>
    ))}
  </ul>
);

export default SocialLinks;
