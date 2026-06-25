import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Shell from './components/layout/Shell';
import Home from './pages/Home';
import AllStickers from './pages/AllStickers';
import ArtistCollection from './pages/ArtistCollection';
import Restocked from './pages/Restocked';
import BlytheMilkbbi from './pages/BlytheMilkbbi';
import About from './pages/About';
import Shipping from './pages/Shipping';
import LinksOut from './pages/LinksOut';
import Interviews from './pages/Interviews';
import OurHouse from './pages/OurHouse';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Shell />}>
          <Route index element={<Home />} />
          <Route path="collections/all" element={<AllStickers />} />
          <Route path="collections/restocked" element={<Restocked />} />
          <Route path="collections/blythe-milkbbi" element={<BlytheMilkbbi />} />
          <Route path="collections/:artistSlug" element={<ArtistCollection />} />
          <Route path="pages/about" element={<About />} />
          <Route path="pages/shipping" element={<Shipping />} />
          <Route path="pages/links-out" element={<LinksOut />} />
          <Route path="pages/our-house" element={<OurHouse />} />
          <Route path="blogs/interviews" element={<Interviews />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

function NotFound() {
  return (
    <div style={{
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'var(--font-mono)',
      color: 'var(--os-text-muted)',
    }}>
      <p style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>404</p>
      <p style={{ fontSize: '0.8rem' }}>Page not found :(</p>
    </div>
  );
}
