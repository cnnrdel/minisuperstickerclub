import { NavLink } from 'react-router-dom';
import NavDropdown from './NavDropdown';
import { artists } from '../../data/artists';
import './Nav.css';

const categoryLinks = [
  { label: 'All Stickers', to: '/collections/all' },
  { label: 'Restocked', to: '/collections/restocked' },
];

const collectionLinks = [
  { label: 'Blythe x MILKBBI', to: '/collections/blythe-milkbbi' },
];

export default function Nav() {
  return (
    <nav className="site-nav">
      <NavDropdown label="CATEGORIES" icon="🐾">
        {categoryLinks.map((l) => (
          <NavLink key={l.to} to={l.to} className={({ isActive }) => 'nav-dropdown__link' + (isActive ? ' active' : '')}>
            {l.label}
          </NavLink>
        ))}
      </NavDropdown>

      <NavDropdown label="FEATURED ARTISTS" icon="🌿">
        {artists.map((a) => (
          <NavLink
            key={a.slug}
            to={`/collections/${a.slug}`}
            className={({ isActive }) => 'nav-dropdown__link' + (isActive ? ' active' : '')}
          >
            {a.navName}
          </NavLink>
        ))}
      </NavDropdown>

      <NavDropdown label="COLLECTIONS" icon="✨">
        {collectionLinks.map((l) => (
          <NavLink key={l.to} to={l.to} className={({ isActive }) => 'nav-dropdown__link' + (isActive ? ' active' : '')}>
            {l.label}
          </NavLink>
        ))}
      </NavDropdown>

      <NavLink to="/pages/our-house" className={({ isActive }) => 'site-nav__link' + (isActive ? ' active' : '')}>
        <span className="nav-icon">🏠</span> Our House
      </NavLink>

      <NavLink to="/blogs/interviews" className={({ isActive }) => 'site-nav__link' + (isActive ? ' active' : '')}>
        <span className="nav-icon">📖</span> Interviews
      </NavLink>

      <NavLink to="/pages/links-out" className={({ isActive }) => 'site-nav__link' + (isActive ? ' active' : '')}>
        <span className="nav-icon">🔗</span> Links Out
      </NavLink>
    </nav>
  );
}
