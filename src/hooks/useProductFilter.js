import { useState, useMemo } from 'react';

const PAGE_SIZE = 24;

export function useProductFilter(allProducts) {
  const [selectedArtists, setSelectedArtists] = useState(new Set());
  const [selectedTags, setSelectedTags] = useState(new Set());
  const [sortMethod, setSortMethod] = useState('featured');
  const [currentPage, setCurrentPage] = useState(1);

  const filtered = useMemo(() => {
    let result = allProducts;

    if (selectedArtists.size > 0) {
      result = result.filter((p) => selectedArtists.has(p.artist));
    }

    if (selectedTags.size > 0) {
      result = result.filter((p) =>
        p.tags.some((t) => selectedTags.has(t)) || p.badges.some((b) => selectedTags.has(b.toLowerCase()))
      );
    }

    return result;
  }, [allProducts, selectedArtists, selectedTags]);

  const sorted = useMemo(() => {
    const copy = [...filtered];
    switch (sortMethod) {
      case 'price-asc':
        return copy.sort((a, b) => a.price - b.price);
      case 'price-desc':
        return copy.sort((a, b) => b.price - a.price);
      case 'name-asc':
        return copy.sort((a, b) => a.name.localeCompare(b.name));
      case 'name-desc':
        return copy.sort((a, b) => b.name.localeCompare(a.name));
      case 'best-selling':
        return copy.sort((a, b) => {
          const aB = a.badges.includes('BEST_SELLER') ? -1 : 0;
          const bB = b.badges.includes('BEST_SELLER') ? -1 : 0;
          return aB - bB;
        });
      case 'newest':
        return copy.sort((a, b) => {
          const aB = a.badges.includes('NEW') ? -1 : 0;
          const bB = b.badges.includes('NEW') ? -1 : 0;
          return aB - bB;
        });
      default:
        return copy;
    }
  }, [filtered, sortMethod]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));

  const displayedProducts = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return sorted.slice(start, start + PAGE_SIZE);
  }, [sorted, currentPage]);

  function toggleArtist(slug) {
    setCurrentPage(1);
    setSelectedArtists((prev) => {
      const next = new Set(prev);
      if (next.has(slug)) next.delete(slug);
      else next.add(slug);
      return next;
    });
  }

  function toggleTag(tag) {
    setCurrentPage(1);
    setSelectedTags((prev) => {
      const next = new Set(prev);
      if (next.has(tag)) next.delete(tag);
      else next.add(tag);
      return next;
    });
  }

  function clearFilters() {
    setCurrentPage(1);
    setSelectedArtists(new Set());
    setSelectedTags(new Set());
  }

  function handleSort(method) {
    setCurrentPage(1);
    setSortMethod(method);
  }

  return {
    displayedProducts,
    totalProducts: filtered.length,
    selectedArtists,
    selectedTags,
    sortMethod,
    currentPage,
    totalPages,
    toggleArtist,
    toggleTag,
    clearFilters,
    setSort: handleSort,
    setPage: setCurrentPage,
  };
}
