import Link from 'next/link';

interface NotFoundTemplateProps {
  message: string;
  url: string;
  linkLabel: string;
}

const NotFoundTemplate = ({ message, url, linkLabel }: NotFoundTemplateProps) => (
  <div className="flex grow flex-col items-center justify-center py-24 text-center">
    <p className="text-accent font-mono text-6xl font-bold">404</p>
    <h1 className="mt-4 text-xl font-semibold">{message}</h1>
    <Link
      href={url}
      className="border-border hover:border-accent hover:text-link mt-8 rounded-full border px-4 py-2 text-sm transition-colors"
    >
      ← {linkLabel}
    </Link>
  </div>
);

export default NotFoundTemplate;
