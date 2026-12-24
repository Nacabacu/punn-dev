import { faGithub, faInstagram, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { AUTHOR } from '@/const';

// Ordered by what visitors most often want: code, work profile, a direct line, then personal.
const LINKS = [
  { label: 'GitHub', url: AUTHOR.github, icon: faGithub },
  { label: 'LinkedIn', url: AUTHOR.linkedin, icon: faLinkedin },
  { label: 'Email', url: `mailto:${AUTHOR.email}`, icon: faEnvelope },
  { label: 'Instagram', url: AUTHOR.instagram, icon: faInstagram },
];

const SocialLinks = () => (
  <ul className="flex flex-wrap gap-2">
    {LINKS.map(({ label, url, icon }) => (
      <li key={label}>
        <a
          href={url}
          data-track="social_link_clicked"
          data-track-platform={label}
          data-track-location="home"
          title={label === 'Email' ? AUTHOR.email : undefined}
          target={url.startsWith('mailto:') ? undefined : '_blank'}
          rel="noopener noreferrer"
          className="border-border text-muted hover:border-accent hover:text-fg inline-flex h-11 items-center gap-2 rounded-full border px-4 text-sm transition-colors"
        >
          <FontAwesomeIcon icon={icon} className="text-base" />
          {label}
        </a>
      </li>
    ))}
  </ul>
);

export default SocialLinks;
