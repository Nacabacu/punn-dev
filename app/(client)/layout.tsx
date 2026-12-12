import type { ReactNode } from 'react';

import Footer from '@/components/footer';
import Navbar from '@/components/navbar';

const ClientLayout = ({ children }: Readonly<{ children: ReactNode }>) => (
  <div className="flex min-h-dvh flex-col">
    <Navbar />
    <main className="flex grow flex-col">{children}</main>
    <Footer />
  </div>
);

export default ClientLayout;
