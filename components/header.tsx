import type { ReactNode } from 'react';

interface HeaderProps {
  title: ReactNode;
  description?: ReactNode;
}

const Header = ({ title, description }: HeaderProps) => (
  <div className="pt-12 pb-8 sm:pt-16">
    <h1 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">{title}</h1>
    {description && <p className="text-muted mt-3">{description}</p>}
  </div>
);

export default Header;
