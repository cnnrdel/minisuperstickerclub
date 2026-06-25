import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { artists } from '../../data/artists';
import './TopBar.css';

export default function TopBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    function onOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  return (
    <header className="os-topbar">
      <Link to="/" className="os-topbar__logo" title="Home">✦</Link>

      <div className="os-topbar__spacer" />

      <div className="os-topbar__actions">
        {/* Filter icon */}
        <Link to="/collections/all" className="os-topbar__btn" title="All Stickers">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="4" y1="6" x2="20" y2="6" />
            <line x1="4" y1="12" x2="20" y2="12" />
            <circle cx="8" cy="6" r="2" fill="currentColor" stroke="none" />
            <circle cx="16" cy="12" r="2" fill="currentColor" stroke="none" />
          </svg>
        </Link>

        {/* Search */}
        <button
          className="os-topbar__btn"
          title="Search"
          onClick={() => setSearchOpen((v) => !v)}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </button>

        {/* Menu */}
        <div ref={menuRef} className="os-topbar__menu-wrap">
          <button
            className="os-topbar__btn"
            title="Menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>

          {menuOpen && (
            <nav className="os-topbar__dropdown">
              <p className="os-dropdown__section">SHOP</p>
              <Link to="/collections/all" className="os-dropdown__link" onClick={() => setMenuOpen(false)}>All Stickers</Link>
              <Link to="/collections/restocked" className="os-dropdown__link" onClick={() => setMenuOpen(false)}>Restocked</Link>
              <Link to="/collections/blythe-milkbbi" className="os-dropdown__link" onClick={() => setMenuOpen(false)}>Blythe × MILKBBI</Link>
              <p className="os-dropdown__section">ARTISTS</p>
              {artists.map((a) => (
                <Link key={a.slug} to={`/collections/${a.slug}`} className="os-dropdown__link" onClick={() => setMenuOpen(false)}>
                  {a.displayName}
                </Link>
              ))}
              <p className="os-dropdown__section">MORE</p>
              <Link to="/blogs/interviews" className="os-dropdown__link" onClick={() => setMenuOpen(false)}>Artist Interviews</Link>
              <Link to="/pages/links-out" className="os-dropdown__link" onClick={() => setMenuOpen(false)}>Links Out</Link>
              <Link to="/pages/about" className="os-dropdown__link" onClick={() => setMenuOpen(false)}>About</Link>
              <Link to="/pages/shipping" className="os-dropdown__link" onClick={() => setMenuOpen(false)}>Shipping & Returns</Link>
            </nav>
          )}
        </div>
      </div>
    </header>
  );
}
