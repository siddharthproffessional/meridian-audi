import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Seo from '../hooks/useSeo.jsx';
import Container from '../components/ui/Container.jsx';
import { Chip } from '../components/ui/Badge.jsx';
import Button from '../components/ui/Button.jsx';
import SearchBar from '../components/inventory/SearchBar.jsx';
import SortDropdown from '../components/inventory/SortDropdown.jsx';
import InventoryFilters from '../components/inventory/InventoryFilters.jsx';
import InventoryGrid from '../components/inventory/InventoryGrid.jsx';
import Pagination from '../components/inventory/Pagination.jsx';
import { useInventoryFilters } from '../hooks/useInventoryFilters.js';

const PAGE_SIZE = 9;

export default function Inventory() {
  // Seed filters from URL query params so footer deep links work
  // (e.g. /inventory?fuelType=Electric).
  const [searchParams] = useSearchParams();
  const initial = useMemo(() => {
    const allowed = ['condition', 'fuelType', 'bodyType', 'model'];
    const seed = {};
    allowed.forEach((k) => {
      const val = searchParams.get(k);
      if (val) seed[k] = val;
    });
    return seed;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const { filters, setFilter, clearOne, clearAll, sort, setSort, results, activeChips, hasActive } =
    useInventoryFilters(initial);

  const [page, setPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Reset to page 1 whenever the result set changes.
  useEffect(() => setPage(1), [filters, sort]);

  const pageCount = Math.ceil(results.length / PAGE_SIZE);
  const paged = results.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handlePageChange = (p) => {
    setPage(p);
    // Scroll back to the top of the results on page change.
    document.getElementById('results-top')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <Seo
        title="Audi Inventory in Seattle"
        description="Browse Meridian Audi's full inventory of new and Audi Certified pre-owned vehicles — A-series, Q-series SUVs, and e-tron EVs. Filter by model, price, fuel type, and more."
      />

      {/* Page header */}
      <section className="border-b border-ink-700/60 bg-ink-900 pb-10 pt-28 lg:pt-32">
        <Container>
          <span className="eyebrow mb-3">Inventory</span>
          <h1 className="text-display-lg">Find your Audi</h1>
          <p className="mt-3 max-w-prose text-mist">
            Every new and Audi Certified pre-owned vehicle on our floor, updated daily. Filter, sort,
            and compare — all in real time.
          </p>
        </Container>
      </section>

      <Container className="py-10">
        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          {/* ---------- Filters: desktop sidebar ---------- */}
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <div className="surface-card p-6">
                <div className="mb-5 flex items-center justify-between">
                  <h2 className="font-display text-lg font-600">Filters</h2>
                  {hasActive && (
                    <button
                      type="button"
                      onClick={clearAll}
                      className="text-xs font-semibold text-electric-300 hover:text-electric-200"
                    >
                      Clear all
                    </button>
                  )}
                </div>
                <InventoryFilters filters={filters} setFilter={setFilter} />
              </div>
            </div>
          </aside>

          {/* ---------- Results column ---------- */}
          <div id="results-top">
            {/* Controls row */}
            <div className="flex flex-col gap-4">
              <SearchBar value={filters.search} onChange={(v) => setFilter('search', v)} />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-mist" aria-live="polite">
                  <span className="font-display text-base font-700 text-paper">{results.length}</span>{' '}
                  {results.length === 1 ? 'vehicle' : 'vehicles'} available
                </p>
                <div className="flex items-center gap-3">
                  {/* Mobile filter trigger */}
                  <Button
                    onClick={() => setMobileFiltersOpen(true)}
                    variant="secondary"
                    size="md"
                    className="lg:hidden"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                      <path d="M3 6h18M6 12h12M10 18h4" strokeLinecap="round" />
                    </svg>
                    Filters
                    {activeChips.length > 0 && (
                      <span className="ml-1 rounded-full bg-electric px-1.5 text-xs text-ink-950">
                        {activeChips.length}
                      </span>
                    )}
                  </Button>
                  <SortDropdown value={sort} onChange={setSort} />
                </div>
              </div>

              {/* Active filter chips */}
              {hasActive && (
                <div className="flex flex-wrap items-center gap-2">
                  {filters.search.trim() && (
                    <Chip label={`Search: ${filters.search}`} onRemove={() => setFilter('search', '')} />
                  )}
                  {activeChips.map((c) => (
                    <Chip key={c.key} label={c.label} onRemove={() => clearOne(c.key)} />
                  ))}
                  <button
                    type="button"
                    onClick={clearAll}
                    className="ml-1 text-xs font-semibold text-slate underline-offset-2 hover:text-paper hover:underline"
                  >
                    Clear all
                  </button>
                </div>
              )}
            </div>

            {/* Grid */}
            <div className="mt-8">
              <InventoryGrid vehicles={paged} onClear={clearAll} />
              <Pagination page={page} pageCount={pageCount} onChange={handlePageChange} />
            </div>
          </div>
        </div>
      </Container>

      {/* ---------- Mobile filter drawer ---------- */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Filters">
          <div
            className="absolute inset-0 bg-ink-950/70 backdrop-blur-sm"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="absolute inset-y-0 right-0 flex w-[88%] max-w-sm flex-col bg-ink-900 shadow-lift">
            <div className="flex items-center justify-between border-b border-ink-700/60 px-5 py-4">
              <h2 className="font-display text-lg font-600">Filters</h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="flex h-10 w-10 items-center justify-center rounded-lg text-mist hover:bg-ink-800"
              >
                <svg width="18" height="18" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-5">
              <InventoryFilters filters={filters} setFilter={setFilter} />
            </div>
            <div className="grid grid-cols-2 gap-3 border-t border-ink-700/60 p-4">
              <Button onClick={clearAll} variant="secondary" size="md">Clear all</Button>
              <Button onClick={() => setMobileFiltersOpen(false)} size="md">
                Show {results.length}
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
