import { Link } from 'react-router-dom';
import './DesktopIcon.css';

export default function DesktopIcon({ to, imgSrc, emoji, label, badge }) {
  return (
    <Link to={to} className="desktop-icon">
      <div className="desktop-icon__img-wrap">
        {badge && <span className="desktop-icon__badge">{badge}</span>}
        {imgSrc ? (
          <img src={imgSrc} alt={label} className="desktop-icon__img" />
        ) : (
          <span className="desktop-icon__emoji">{emoji}</span>
        )}
      </div>
      <span className="desktop-icon__label">{label}</span>
    </Link>
  );
}
