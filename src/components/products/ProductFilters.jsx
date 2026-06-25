import { artists } from '../../data/artists';
import './ProductFilters.css';

const TAGS = ['water resistant', 'UV resistant', 'bestseller'];

export default function ProductFilters({ selectedArtists, selectedTags, onToggleArtist, onToggleTag, onClear }) {
  const hasFilters = selectedArtists.size > 0 || selectedTags.size > 0;

  return (
    <aside className="product-filters">
      <div className="product-filters__header">
        <span className="product-filters__title">Filter</span>
        {hasFilters && (
          <button className="product-filters__clear" onClick={onClear}>Clear all</button>
        )}
      </div>

      <div className="product-filters__group">
        <p className="product-filters__group-label">Artist</p>
        {artists.map((a) => (
          <label key={a.slug} className="filter-checkbox">
            <input
              type="checkbox"
              checked={selectedArtists.has(a.slug)}
              onChange={() => onToggleArtist(a.slug)}
            />
            <span className="filter-checkbox__label">{a.displayName}</span>
          </label>
        ))}
      </div>

      <div className="product-filters__group">
        <p className="product-filters__group-label">Features</p>
        {TAGS.map((tag) => (
          <label key={tag} className="filter-checkbox">
            <input
              type="checkbox"
              checked={selectedTags.has(tag)}
              onChange={() => onToggleTag(tag)}
            />
            <span className="filter-checkbox__label">{tag}</span>
          </label>
        ))}
      </div>
    </aside>
  );
}
