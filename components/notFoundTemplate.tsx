import Link from 'next/link';

interface NotFoundTemplateProps {
  message: string;
  /** The first link is the primary way forward. */
  links: { url: string; label: string }[];
}

const NotFoundTemplate = ({ message, links }: NotFoundTemplateProps) => (
  <div className="flex grow flex-col items-center justify-center py-24 text-center">
    <p className="text-accent font-mono text-6xl font-bold">404</p>
    <h1 className="mt-4 text-xl font-semibold">{message}</h1>
    <div className="mt-8 flex flex-wrap justify-center gap-3">
      {links.map(({ url, label }, i) => (
        <Link
          key={url}
          href={url}
          className={
            i === 0
              ? 'bg-accent text-accent-fg rounded-full px-5 py-2.5 text-sm font-medium transition-opacity hover:opacity-90'
              : 'border-border hover:border-accent hover:text-link rounded-full border px-5 py-2.5 text-sm transition-colors'
          }
        >
          {label}
        </Link>
      ))}
    </div>
  </div>
);

export default NotFoundTemplate;
