import { Link } from 'react-router-dom';
import './ProductThumb.css';

const CDN = 'https://cdn.shopify.com/s/files/1/0121/0810/3738/';

const BADGE_LABEL = {
  NEW: 'NEW',
  BEST_SELLER: 'BEST SELLER',
  RESTOCKED: 'RESTOCKED',
  SOLD_OUT: 'SOLD OUT',
};

const BADGE_CLASS = {
  NEW: 'badge--new',
  BEST_SELLER: 'badge--best',
  RESTOCKED: 'badge--restocked',
  SOLD_OUT: 'badge--sold',
};

const COLORS = [
  '#e8d5d5', '#d5e8d5', '#d5d5e8', '#e8e5d5',
  '#dde8d5', '#e8d5e5', '#d5e8e8', '#e8ddd5',
];

function hashColor(id) {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) | 0;
  return COLORS[Math.abs(h) % COLORS.length];
}

export default function ProductThumb({ product }) {
  const { id, name, price, badges, image } = product;
  const primaryBadge = badges[0];
  const isSoldOut = badges.includes('SOLD_OUT');
  const imgSrc = image ? CDN + image : null;

  return (
    <Link to={`/products/${id}`} className="product-thumb">
      <div className="product-thumb__image" style={!imgSrc ? { background: hashColor(id) } : {}}>
        {imgSrc && (
          <img
            src={imgSrc}
            alt={name}
            loading="lazy"
            onError={(e) => { e.currentTarget.style.display = 'none'; }}
          />
        )}
        {primaryBadge && (
          <span className={`product-thumb__badge ${BADGE_CLASS[primaryBadge] || ''}`}>
            {BADGE_LABEL[primaryBadge]}
          </span>
        )}
      </div>
      <p className="product-thumb__name">{name}</p>
      <p className="product-thumb__price">
        {isSoldOut ? 'Sold Out' : `$${price.toFixed(2)}`}
      </p>
    </Link>
  );
}
