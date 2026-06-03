import { Outlet } from 'react-router-dom';
import { ContactBar } from './ContactBar';
import { Header } from './Header';
import { Footer } from './Footer';
import { QuoteDrawer } from './QuoteDrawer';
import { ScrollToTop } from './ScrollToTop';

export const Layout = () => (
  <div className="flex min-h-screen flex-col">
    <ScrollToTop />
    <ContactBar />
    <Header />
    <main className="flex-1">
      <Outlet />
    </main>
    <Footer />
    <QuoteDrawer />
  </div>
);
