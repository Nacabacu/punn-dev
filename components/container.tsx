import clsx from 'clsx';
import type { ReactNode } from 'react';

const Container = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div className={clsx('mx-auto w-full max-w-2xl px-5', className)}>{children}</div>
);

export default Container;
