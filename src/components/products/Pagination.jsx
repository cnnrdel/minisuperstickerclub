import './Pagination.css';

export default function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  return (
    <div className="os-pagination">
      <button
        className="os-pagination__btn"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
      >← Prev</button>

      {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
        <button
          key={p}
          className={`os-pagination__btn${currentPage === p ? ' os-pagination__btn--active' : ''}`}
          onClick={() => onPageChange(p)}
        >{p}</button>
      ))}

      <button
        className="os-pagination__btn"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
      >Next →</button>
    </div>
  );
}
