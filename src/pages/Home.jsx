import DesktopIcon from '../components/layout/DesktopIcon';
import './Home.css';

const CDN = 'https://cdn.shopify.com/s/files/1/0121/0810/3738/';

const ICONS = [
  {
    to: '/collections/all',
    emoji: '📁',
    label: 'SHOP: ALL\nSTICKERS',
    badge: null,
  },
  {
    to: '/collections/blythe-milkbbi',
    imgSrc: CDN + 'files/Blythe_stock_pic3.jpg',
    label: 'BLYTHE X\nMILKBBI',
    badge: 'NEW!',
  },
  {
    to: '/collections/restocked',
    imgSrc: CDN + 'files/newmonanascii2.jpg',
    label: 'SHOP:\nRESTOCKED',
    badge: null,
  },
  {
    to: '/collections/uou-cute',
    imgSrc: CDN + 'files/uou9.jpg',
    label: 'UOU___CUTE',
    badge: 'NEW!',
  },
  {
    to: '/blogs/interviews',
    emoji: '📰',
    label: "WHAT'S NEW?",
    badge: null,
  },
  {
    to: '/pages/our-house',
    emoji: '🏠',
    label: 'OUR HOUSE',
    badge: null,
  },
];

export default function Home() {
  return (
    <div className="os-desktop">
      <div className="desktop-icons">
        {ICONS.map((icon) => (
          <DesktopIcon
            key={icon.to}
            to={icon.to}
            imgSrc={icon.imgSrc}
            emoji={icon.emoji}
            label={icon.label}
            badge={icon.badge}
          />
        ))}
      </div>
    </div>
  );
}
