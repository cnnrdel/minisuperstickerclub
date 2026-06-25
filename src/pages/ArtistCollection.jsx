import { useParams } from 'react-router-dom';
import { products } from '../data/products';
import { getArtistBySlug } from '../data/artists';
import { useProductFilter } from '../hooks/useProductFilter';
import FileManager from '../components/layout/FileManager';
import ProductThumb from '../components/products/ProductThumb';
import ProductSort from '../components/products/ProductSort';
import Pagination from '../components/products/Pagination';
import './CollectionPage.css';

export default function ArtistCollection() {
  const { artistSlug } = useParams();
  const artist = getArtistBySlug(artistSlug);
  const artistProducts = products.filter((p) => p.artist === artistSlug);

  const { displayedProducts, totalProducts, sortMethod, currentPage, totalPages, setSort, setPage } =
    useProductFilter(artistProducts);

  if (!artist) {
    return (
      <FileManager title="NOT FOUND">
        <p style={{ padding: '2rem', color: 'var(--os-text-muted)', fontSize: '0.8rem' }}>
          Artist not found.
        </p>
      </FileManager>
    );
  }

  return (
    <FileManager title={artist.displayName}>
      {artist.bio && (
        <p className="artist-bio-inline">{artist.bio}</p>
      )}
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
