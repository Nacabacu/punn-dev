import Footer from '@/components/footer';
import Navbar from '@/components/navbar';
import NotFoundTemplate from '@/components/notFoundTemplate';
import { HOME_URL } from '@/const';

const NotFound = () => (
  <div className="flex min-h-dvh flex-col">
    <Navbar />
    <main className="flex grow flex-col">
      <NotFoundTemplate message="This page doesn't exist." url={HOME_URL} linkLabel="Back home" />
    </main>
    <Footer />
  </div>
);

export default NotFound;
