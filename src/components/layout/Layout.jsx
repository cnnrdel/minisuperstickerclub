import { Outlet } from 'react-router-dom';
import AnnouncementBanner from './AnnouncementBanner';
import Header from './Header';
import Footer from './Footer';

export default function Layout() {
  return (
    <>
      <AnnouncementBanner />
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
