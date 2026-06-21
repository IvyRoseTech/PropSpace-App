import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { propertyApi } from '../api/properties';
import { useAuth } from '../context/useAuth';
import LoadingState from '../components/ui/LoadingState';
import ErrorState from '../components/ui/ErrorState';
import Button from '../components/ui/Button';
import { formatPrice, getErrorMessage } from '../utils/errors';

const PLACEHOLDER_IMG =
  'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500"%3E%3Crect width="800" height="500" fill="%23D8DCE3"/%3E%3Ctext x="50%25" y="50%25" font-family="monospace" font-size="20" fill="%238A8F98" text-anchor="middle" dy=".3em"%3ENo image provided%3C/text%3E%3C/svg%3E';

export default function PropertyDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  const [property, setProperty] = useState(null);
  const [status, setStatus] = useState('loading');
  const [errorMsg, setErrorMsg] = useState('');
  const [activeImage, setActiveImage] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');

  const fetchProperty = async () => {
    setStatus('loading');
    setErrorMsg('');
    try {
      const res = await propertyApi.getOne(id);
      setProperty(res.data.property);
      setActiveImage(0);
      setStatus('success');
    } catch (err) {
      setErrorMsg(getErrorMessage(err));
      setStatus(err.response?.status === 404 ? 'notfound' : 'error');
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchProperty();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const isOwner =
    isAuthenticated && property && (property.owner?._id === user?._id || property.owner === user?._id);

  const handleDelete = async () => {
    if (!window.confirm('Permanently remove this listing? This action cannot be undone.')) return;
    setDeleting(true);
    setDeleteError('');
    try {
      await propertyApi.remove(id);
      navigate('/my-listings', { replace: true });
    } catch (err) {
      setDeleteError(getErrorMessage(err));
      setDeleting(false);
    }
  };

  if (status === 'loading') return <LoadingState label="Loading listing" />;

  if (status === 'notfound') {
    return (
      <ErrorState
        title="Listing not found"
        message="This property may have been removed or never existed."
      />
    );
  }

  if (status === 'error') {
    return <ErrorState message={errorMsg} onRetry={fetchProperty} />;
  }

  const images = property.images?.length ? property.images : [PLACEHOLDER_IMG];

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr]">
      <div>
        <div className="aspect-[4/3] overflow-hidden rounded border border-line bg-line">
          <img
            src={images[activeImage]}
            alt={property.title}
            className="h-full w-full object-cover"
            onError={(e) => {
              e.currentTarget.src = PLACEHOLDER_IMG;
            }}
          />
        </div>
        {images.length > 1 && (
          <div className="mt-3 flex gap-2 overflow-x-auto">
            {images.map((img, idx) => (
              <button
                key={img + idx}
                onClick={() => setActiveImage(idx)}
                className={`h-16 w-20 flex-shrink-0 overflow-hidden rounded-sm border ${
                  idx === activeImage ? 'border-clay' : 'border-line'
                }`}
              >
                <img
                  src={img}
                  alt=""
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src = PLACEHOLDER_IMG;
                  }}
                />
              </button>
            ))}
          </div>
        )}
      </div>

      <div>
        <div className="flex items-start justify-between gap-4">
          <div className="rounded-sm border border-line px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-muted">
            {property.propertyType} &middot; {property.listingPurpose === 'rent' ? 'For rent' : 'For sale'}
          </div>
        </div>

        <h1 className="mt-3 font-display text-3xl font-semibold leading-tight text-ink">
          {property.title}
        </h1>
        <p className="mt-1 font-mono text-sm uppercase tracking-wider text-muted">
          {property.location?.city}, {property.location?.country}
        </p>

        <p className="mt-4 inline-block bg-clay px-3 py-1 font-mono text-lg font-medium text-paper">
          {formatPrice(property.price)}
          {property.listingPurpose === 'rent' && <span className="text-sm opacity-80"> /mo</span>}
        </p>

        <p className="mt-6 whitespace-pre-line text-sm leading-relaxed text-ink/80">
          {property.description}
        </p>

        <div className="mt-6 border-t border-line pt-4 text-sm text-muted">
          <p>
            Listed by{' '}
            <span className="font-medium text-ink">{property.owner?.username || 'a member'}</span>
          </p>
        </div>

        {isOwner && (
          <div className="mt-6 flex flex-col gap-3 border-t border-line pt-4">
            {deleteError && (
              <div className="rounded-sm border border-clay/40 bg-clay/5 px-3 py-2 text-sm text-clay">
                {deleteError}
              </div>
            )}
            <div className="flex gap-3">
              <Link to={`/listings/${property._id}/edit`}>
                <Button variant="secondary">Edit listing</Button>
              </Link>
              <Button variant="danger" loading={deleting} onClick={handleDelete}>
                Delete listing
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
