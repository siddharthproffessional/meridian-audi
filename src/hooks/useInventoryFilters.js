import { useMemo, useState, useCallback } from 'react';
import { inventory } from '../data/inventory.js';

/*
 * INVENTORY FILTER / SEARCH / SORT PIPELINE
 * ----------------------------------------------------------------------------
 * All client-side and memoized so interactions are instant even as filters
 * change. The pipeline runs in this order:
 *   1. free-text search (make/model/trim/year)
 *   2. faceted filters (model, trim, year, color, body, fuel, condition, price)
 *   3. sort
 *
 * `initial` lets the page seed filters from URL query params (deep links from
 * the footer, e.g. ?fuelType=Electric).
 */

export const SORTS = {
  'price-asc': { label: 'Price: Low to High', fn: (a, b) => a.price - b.price },
  'price-desc': { label: 'Price: High to Low', fn: (a, b) => b.price - a.price },
  'year-desc': { label: 'Newest Year', fn: (a, b) => b.year - a.year || a.price - b.price },
  'mileage-asc': { label: 'Lowest Mileage', fn: (a, b) => a.mileage - b.mileage },
};

const EMPTY = {
  search: '',
  model: '',
  trim: '',
  year: '',
  exteriorColor: '',
  bodyType: '',
  fuelType: '',
  condition: '',
  maxPrice: '', // single upper-bound slider value
};

export function useInventoryFilters(initial = {}) {
  const [filters, setFilters] = useState({ ...EMPTY, ...initial });
  const [sort, setSort] = useState('year-desc');

  const setFilter = useCallback((key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }, []);

  const clearAll = useCallback(() => setFilters(EMPTY), []);

  const clearOne = useCallback((key) => {
    setFilters((prev) => ({ ...prev, [key]: EMPTY[key] }));
  }, []);

  // The derived, fully-processed list. Recomputes only when inputs change.
  const results = useMemo(() => {
    const q = filters.search.trim().toLowerCase();

    let list = inventory.filter((v) => {
      // 1. free-text search across make/model/trim/year
      if (q) {
        const haystack = `${v.year} ${v.make} ${v.model} ${v.trim}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      // 2. exact-match facets (skip when filter is empty)
      if (filters.model && v.model !== filters.model) return false;
      if (filters.trim && v.trim !== filters.trim) return false;
      if (filters.year && v.year !== Number(filters.year)) return false;
      if (filters.exteriorColor && v.exteriorColor !== filters.exteriorColor) return false;
      if (filters.bodyType && v.bodyType !== filters.bodyType) return false;
      if (filters.fuelType && v.fuelType !== filters.fuelType) return false;
      if (filters.condition && v.condition !== filters.condition) return false;
      // 3. price upper bound
      if (filters.maxPrice && v.price > Number(filters.maxPrice)) return false;
      return true;
    });

    // 4. sort (copy first so we don't mutate the source array)
    list = [...list].sort(SORTS[sort].fn);
    return list;
  }, [filters, sort]);

  // Active filters as a list for the chip row (excludes empty + search handled separately).
  const activeChips = useMemo(() => {
    const labels = {
      model: 'Model',
      trim: 'Trim',
      year: 'Year',
      exteriorColor: 'Color',
      bodyType: 'Body',
      fuelType: 'Fuel',
      condition: 'Condition',
      maxPrice: 'Max price',
    };
    return Object.entries(filters)
      .filter(([key, val]) => key !== 'search' && val !== '')
      .map(([key, val]) => ({
        key,
        label: key === 'maxPrice' ? `Under $${Number(val).toLocaleString()}` : `${labels[key]}: ${val}`,
      }));
  }, [filters]);

  const hasActive = activeChips.length > 0 || filters.search.trim() !== '';

  return {
    filters,
    setFilter,
    clearOne,
    clearAll,
    sort,
    setSort,
    results,
    activeChips,
    hasActive,
  };
}
