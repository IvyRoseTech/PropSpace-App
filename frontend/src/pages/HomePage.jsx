import { useCallback, useEffect, useState } from 'react';
import { propertyApi } from '../api/properties';
import PropertyCard from '../components/property/PropertyCard';
import FilterSidebar from '../components/property/FilterSidebar';
import LoadingState from '../components/ui/LoadingState';
import EmptyState from '../components/ui/EmptyState';
import ErrorState from '../components/ui/ErrorState';
import Button from '../components/ui/Button';
import { getErrorMessage } from '../utils/errors';

const DEFAULT_FILTERS = { city: '', minPrice: '', maxPrice: '', propertyType: '', listingPurpose: '' };

export default function HomePage() {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [page, setPage] = useState(1);
  const [data, setData] = useState(null);
  const [status, setStatus] = useState('loading'); // loading | success | error
  const [errorMsg, setErrorMsg] = useState('');

  const fetchFeed = useCallback(async (currentFilters, currentPage) => {
    setStatus('loading');
    setErrorMsg('');
    try {
      const params = { page: currentPage, limit: 9 };
      if (currentFilters.city) params.city = currentFilters.city;
      if (currentFilters.minPrice) params.minPrice = currentFilters.minPrice;
      if (currentFilters.maxPrice) params.maxPrice = currentFilters.maxPrice;
      if (currentFilters.propertyType) params.propertyType = currentFilters.propertyType;
      if (currentFilters.listingPurpose) params.listingPurpose = currentFilters.listingPurpose;

      const res = await propertyApi.getFeed(params);
      setData(res.data);
      setStatus('success');
    } catch (err) {
      setErrorMsg(getErrorMessage(err));
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchFeed(filters, page);
  }, [fetchFeed, filters, page]);

  const handleApplyFilters = (newFilters) => {
    setPage(1);
    setFilters(newFilters);
  };

  return (
    <div>
      <div className="mb-10 max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted">Public feed</p>
        <h1 className="mt-2 font-display text-4xl font-semibold leading-tight text-ink">
          Browse properties for rent &amp; sale
        </h1>
        <p className="mt-3 text-sm text-ink/70">
          Filter by city, price range, and property type. No account needed to browse.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[280px_1fr]">
        <aside>
          <FilterSidebar initialFilters={filters} onApply={handleApplyFilters} />
        </aside>

        <section>
          {status === 'loading' && <LoadingState label="Loading listings" />}

          {status === 'error' && (
            <ErrorState message={errorMsg} onRetry={() => fetchFeed(filters, page)} />
          )}

          {status === 'success' && data.items.length === 0 && (
            <EmptyState
              title="No properties match your filters"
              message="Try widening your search by clearing some filters."
            />
          )}

          {status === 'success' && data.items.length > 0 && (
            <>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {data.items.map((property) => (
                  <PropertyCard key={property._id} property={property} />
                ))}
              </div>

              {data.totalPages > 1 && (
                <div className="mt-8 flex items-center justify-between border-t border-line pt-4">
                  <Button
                    variant="secondary"
                    disabled={page <= 1}
                    onClick={() => setPage((p) => p - 1)}
                  >
                    Previous
                  </Button>
                  <span className="font-mono text-xs uppercase tracking-widest text-muted">
                    Page {data.page} of {data.totalPages}
                  </span>
                  <Button
                    variant="secondary"
                    disabled={page >= data.totalPages}
                    onClick={() => setPage((p) => p + 1)}
                  >
                    Next
                  </Button>
                </div>
              )}
            </>
          )}
        </section>
      </div>
    </div>
  );
}
