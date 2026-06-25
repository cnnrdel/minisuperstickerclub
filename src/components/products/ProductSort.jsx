import './ProductSort.css';

const SORT_OPTIONS = [
  { value: 'featured',     label: 'Featured' },
  { value: 'best-selling', label: 'Best Selling' },
  { value: 'name-asc',     label: 'A–Z' },
  { value: 'name-desc',    label: 'Z–A' },
  { value: 'price-asc',    label: 'Price ↑' },
  { value: 'price-desc',   label: 'Price ↓' },
  { value: 'newest',       label: 'Newest' },
];

export default function ProductSort({ value, onChange, hideCount }) {
  return (
    <div className="os-sort">
      <label htmlFor="os-sort-select" className="os-sort__label">Sort:</label>
      <select
        id="os-sort-select"
        className="os-sort__select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {SORT_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </div>
  );
}
