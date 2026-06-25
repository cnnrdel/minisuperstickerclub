import { Link } from 'react-router-dom';
import ProductBadge from './ProductBadge';
import { artists } from '../../data/artists';
import './ProductCard.css';

const PALETTE = [
  '#ffd6e7', '#b8d4f0', '#c8f0e0', '#fde8b0',
  '#e8d5f5', '#ffd6c8', '#d6f0e8', '#f0e0d6',
];

function getColor(id) {
  let hash = 0;
  for (let i = 0; i < id.length; i++) hash = (hash * 31 + id.charCodeAt(i)) & 0xffffffff;
  return PALETTE[Math.abs(hash) % PALETTE.length];
}

function getInitials(name) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}

export default function ProductCard({ product }) {
  const { id, name, price, artist: artistSlug, badges } = product;
  const artistData = artists.find((a) => a.slug === artistSlug);
  const artistName = artistData ? artistData.displayName : artistSlug;
  const isSoldOut = badges.includes('SOLD_OUT');
  const bgColor = getColor(id);

  return (
    <article className={`product-card${isSoldOut ? ' product-card--sold-out' : ''}`}>
      <Link to={`/products/${id}`} className="product-card__image-link">
        <div className="product-card__image" style={{ background: bgColor }}>
          <span className="product-card__initials">{getInitials(name)}</span>
          {badges.length > 0 && (
            <div className="product-card__badges">
              {badges.map((b) => (
                <ProductBadge key={b} badge={b} />
              ))}
            </div>
          )}
        </div>
      </Link>
      <div className="product-card__info">
        <Link to={`/collections/${artistSlug}`} className="product-card__artist">{artistName}</Link>
        <Link to={`/products/${id}`} className="product-card__name">{name}</Link>
        <p className="product-card__price">
          {isSoldOut ? (
            <span className="product-card__sold-out">Sold Out</span>
          ) : (
            `$${price.toFixed(2)}`
          )}
        </p>
      </div>
    </article>
  );
}
