import Footer from '@/components/footer';
import Navbar from '@/components/navbar';

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <div className="bg-background transition-background-color dark:bg-backgroundDark flex min-h-screen flex-col">
      <div className="flex grow flex-col">
        <Navbar />
        <main className="mt-16 flex grow justify-center">{children}</main>
      </div>
      <Footer />
    </div>
  );
};

export default RootLayout;
