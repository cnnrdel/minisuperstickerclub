import { products } from '../data/products';
import { useProductFilter } from '../hooks/useProductFilter';
import FileManager from '../components/layout/FileManager';
import ProductThumb from '../components/products/ProductThumb';
import ProductSort from '../components/products/ProductSort';
import Pagination from '../components/products/Pagination';
import './CollectionPage.css';

const restockedProducts = products.filter((p) => p.badges.includes('RESTOCKED'));

export default function Restocked() {
  const { displayedProducts, totalProducts, sortMethod, currentPage, totalPages, setSort, setPage } =
    useProductFilter(restockedProducts);

  return (
    <FileManager title="RESTOCKED">
      <div className="collection-toolbar">
        <span className="collection-count">{totalProducts} products</span>
        <ProductSort value={sortMethod} onChange={setSort} totalProducts={totalProducts} hideCount />
      </div>
      <div className="product-grid-os">
        {displayedProducts.map((p) => (
          <ProductThumb key={p.id} product={p} />
        ))}
      </div>
      <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setPage} />
    </FileManager>
  );
}
