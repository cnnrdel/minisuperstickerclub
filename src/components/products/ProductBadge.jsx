import './ProductBadge.css';

const BADGE_LABELS = {
  NEW: 'NEW',
  BEST_SELLER: 'BEST SELLER',
  RESTOCKED: 'RESTOCKED',
  SOLD_OUT: 'SOLD OUT',
};

export default function ProductBadge({ badge }) {
  if (!badge || !BADGE_LABELS[badge]) return null;
  return (
    <span className={`product-badge product-badge--${badge.toLowerCase().replace('_', '-')}`}>
      {BADGE_LABELS[badge]}
    </span>
  );
}
