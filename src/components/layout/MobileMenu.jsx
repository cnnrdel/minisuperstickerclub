import { NavLink } from 'react-router-dom';
import { artists } from '../../data/artists';
import './MobileMenu.css';

export default function MobileMenu({ open, onClose }) {
  return (
    <div className={`mobile-menu${open ? ' mobile-menu--open' : ''}`} aria-hidden={!open}>
      <div className="mobile-menu__section">
        <p className="mobile-menu__label">CATEGORIES</p>
        <NavLink to="/collections/all" className="mobile-menu__link" onClick={onClose}>All Stickers</NavLink>
        <NavLink to="/collections/restocked" className="mobile-menu__link" onClick={onClose}>Restocked</NavLink>
      </div>

      <div className="mobile-menu__section">
        <p className="mobile-menu__label">FEATURED ARTISTS</p>
        {artists.map((a) => (
          <NavLink
            key={a.slug}
            to={`/collections/${a.slug}`}
            className="mobile-menu__link"
            onClick={onClose}
          >
            {a.navName}
          </NavLink>
        ))}
      </div>

      <div className="mobile-menu__section">
        <p className="mobile-menu__label">COLLECTIONS</p>
        <NavLink to="/collections/blythe-milkbbi" className="mobile-menu__link" onClick={onClose}>Blythe x MILKBBI</NavLink>
      </div>

      <div className="mobile-menu__section">
        <NavLink to="/pages/our-house" className="mobile-menu__link" onClick={onClose}>🏠 Our House</NavLink>
        <NavLink to="/blogs/interviews" className="mobile-menu__link" onClick={onClose}>📖 Artist Interviews</NavLink>
        <NavLink to="/pages/links-out" className="mobile-menu__link" onClick={onClose}>🔗 Links Out</NavLink>
        <NavLink to="/pages/about" className="mobile-menu__link" onClick={onClose}>About</NavLink>
        <NavLink to="/pages/shipping" className="mobile-menu__link" onClick={onClose}>Shipping & Returns</NavLink>
      </div>
    </div>
  );
}
