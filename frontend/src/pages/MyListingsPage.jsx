import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { propertyApi } from '../api/properties';
import PropertyCard from '../components/property/PropertyCard';
import LoadingState from '../components/ui/LoadingState';
import EmptyState from '../components/ui/EmptyState';
import ErrorState from '../components/ui/ErrorState';
import Button from '../components/ui/Button';
import { getErrorMessage } from '../utils/errors';

export default function MyListingsPage() {
  const [properties, setProperties] = useState([]);
  const [status, setStatus] = useState('loading');
  const [errorMsg, setErrorMsg] = useState('');

  const fetchListings = async () => {
    setStatus('loading');
    try {
      const res = await propertyApi.getMine();
      setProperties(res.data.properties);
      setStatus('success');
    } catch (err) {
      setErrorMsg(getErrorMessage(err));
      setStatus('error');
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchListings();
  }, []);

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted">Private feed</p>
          <h1 className="mt-2 font-display text-3xl text-ink">My listings</h1>
        </div>
        <Link to="/listings/new">
          <Button>New listing</Button>
        </Link>
      </div>

      {status === 'loading' && <LoadingState label="Loading your listings" />}

      {status === 'error' && <ErrorState message={errorMsg} onRetry={fetchListings} />}

      {status === 'success' && properties.length === 0 && (
        <EmptyState
          title="You haven't listed any properties yet"
          message="Publish your first listing to see it appear here."
          action={
            <Link to="/listings/new">
              <Button>Publish a property</Button>
            </Link>
          }
        />
      )}

      {status === 'success' && properties.length > 0 && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {properties.map((property) => (
            <PropertyCard key={property._id} property={property} />
          ))}
        </div>
      )}
    </div>
  );
}
