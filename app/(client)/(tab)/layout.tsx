import type { ReactNode } from 'react';

import Container from '@/components/container';

const TabLayout = ({ children }: Readonly<{ children: ReactNode }>) => (
  <Container className="flex grow flex-col">{children}</Container>
);

export default TabLayout;
