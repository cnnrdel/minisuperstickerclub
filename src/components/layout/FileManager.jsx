import { NavLink } from 'react-router-dom';
import { artists } from '../../data/artists';
import './FileManager.css';

export default function FileManager({ title, icon, children }) {
  return (
    <div className="file-manager">
      <aside className="file-manager__sidebar">
        <div className="sidebar-section-name">
          {icon && <span className="sidebar-section-icon">{icon}</span>}
          {title}
        </div>
        <nav className="sidebar-nav">
          <p className="sidebar-nav__label">SHOP</p>
          <NavLink to="/collections/all" className={({ isActive }) => 'sidebar-nav__link' + (isActive ? ' active' : '')}>
            All Stickers
          </NavLink>
          <NavLink to="/collections/restocked" className={({ isActive }) => 'sidebar-nav__link' + (isActive ? ' active' : '')}>
            Restocked
          </NavLink>
          <NavLink to="/collections/blythe-milkbbi" className={({ isActive }) => 'sidebar-nav__link' + (isActive ? ' active' : '')}>
            Blythe × MILKBBI
          </NavLink>
          <p className="sidebar-nav__label">ARTISTS</p>
          {artists.map((a) => (
            <NavLink
              key={a.slug}
              to={`/collections/${a.slug}`}
              className={({ isActive }) => 'sidebar-nav__link' + (isActive ? ' active' : '')}
            >
              {a.displayName}
            </NavLink>
          ))}
          <p className="sidebar-nav__label">MORE</p>
          <NavLink to="/blogs/interviews" className={({ isActive }) => 'sidebar-nav__link' + (isActive ? ' active' : '')}>
            Interviews
          </NavLink>
          <NavLink to="/pages/links-out" className={({ isActive }) => 'sidebar-nav__link' + (isActive ? ' active' : '')}>
            Links Out
          </NavLink>
          <NavLink to="/pages/about" className={({ isActive }) => 'sidebar-nav__link' + (isActive ? ' active' : '')}>
            About
          </NavLink>
          <NavLink to="/pages/shipping" className={({ isActive }) => 'sidebar-nav__link' + (isActive ? ' active' : '')}>
            Shipping
          </NavLink>
        </nav>
      </aside>
      <main className="file-manager__content">
        {children}
      </main>
    </div>
  );
}
