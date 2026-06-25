import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="footer-grid">
          <div className="footer-col">
            <p className="footer-logo">miniSUPER<br />Sticker Club</p>
            <p className="footer-tagline">Tiny portable artwork, delivered to you.</p>
            <a href="mailto:hello@minisupersticker.club" className="footer-email">
              hello@minisupersticker.club
            </a>
            <p className="footer-response">Response within 48 hours</p>
            <a
              href="https://instagram.com/minisuperstickerclub"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-instagram"
              aria-label="Instagram"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
              @minisuperstickerclub
            </a>
          </div>

          <div className="footer-col">
            <p className="footer-col__heading">Shop</p>
            <Link to="/collections/all">All Stickers</Link>
            <Link to="/collections/restocked">Restocked</Link>
            <Link to="/collections/blythe-milkbbi">Blythe x MILKBBI</Link>
          </div>

          <div className="footer-col">
            <p className="footer-col__heading">Info</p>
            <Link to="/pages/about">About</Link>
            <Link to="/pages/shipping">Shipping &amp; Returns</Link>
            <Link to="/pages/privacy">Privacy Policy</Link>
            <Link to="/blogs/interviews">Artist Interviews</Link>
            <Link to="/pages/links-out">Links Out</Link>
          </div>

          <div className="footer-col">
            <p className="footer-col__heading">Artists</p>
            <Link to="/collections/chibuyum">ChibuYum</Link>
            <Link to="/collections/gogo-project">GOGO!project</Link>
            <Link to="/collections/milkbbi">MILKBBI</Link>
            <Link to="/collections/monanbear">MONANBEAR</Link>
            <Link to="/collections/omochialien">もちエイリアン</Link>
            <Link to="/collections/uou-cute">UOU___CUTE</Link>
            <Link to="/collections/yue-wu">Yue Wu</Link>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-payment">
            {['Visa', 'Mastercard', 'Amex', 'PayPal', 'Apple Pay', 'Google Pay', 'Shop Pay'].map((p) => (
              <span key={p} className="payment-badge">{p}</span>
            ))}
          </div>
          <p className="footer-copyright">
            © 2026 miniSUPER Sticker Club &nbsp;·&nbsp;{' '}
            <Link to="/pages/privacy">Privacy Policy</Link>
            &nbsp;·&nbsp; Powered by Shopify
          </p>
        </div>
      </div>
    </footer>
  );
}
