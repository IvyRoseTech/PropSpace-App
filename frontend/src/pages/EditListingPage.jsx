import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { propertyApi } from '../api/properties';
import { useAuth } from '../context/useAuth';
import PropertyForm from '../components/property/PropertyForm';
import LoadingState from '../components/ui/LoadingState';
import ErrorState from '../components/ui/ErrorState';
import { getErrorMessage, getFieldErrors } from '../utils/errors';

export default function EditListingPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [property, setProperty] = useState(null);
  const [status, setStatus] = useState('loading');
  const [errorMsg, setErrorMsg] = useState('');

  const fetchProperty = async () => {
    setStatus('loading');
    try {
      const res = await propertyApi.getOne(id);
      const ownerId = res.data.property.owner?._id || res.data.property.owner;
      if (ownerId !== user?._id) {
        setStatus('forbidden');
        return;
      }
      setProperty(res.data.property);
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

  const handleSubmit = async (payload) => {
    try {
      await propertyApi.update(id, payload);
      navigate(`/listings/${id}`);
    } catch (err) {
      const e = new Error(getErrorMessage(err));
      e.fieldErrors = mapServerFields(getFieldErrors(err));
      throw e;
    }
  };

  if (status === 'loading') return <LoadingState label="Loading listing" />;
  if (status === 'notfound') return <ErrorState title="Listing not found" />;
  if (status === 'forbidden')
    return (
      <ErrorState
        title="You can't edit this listing"
        message="Only the author of a listing can modify it."
      />
    );
  if (status === 'error') return <ErrorState message={errorMsg} onRetry={fetchProperty} />;

  const initialValues = {
    title: property.title,
    description: property.description,
    price: String(property.price),
    city: property.location?.city || '',
    country: property.location?.country || '',
    propertyType: property.propertyType,
    listingPurpose: property.listingPurpose,
    images: (property.images || []).join('\n'),
  };

  return (
    <div className="mx-auto max-w-2xl">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted">Edit listing</p>
      <h1 className="mt-2 mb-8 font-display text-3xl text-ink">{property.title}</h1>
      <PropertyForm initialValues={initialValues} onSubmit={handleSubmit} submitLabel="Save changes" />
    </div>
  );
}

function mapServerFields(fieldErrors) {
  const mapped = {};
  Object.entries(fieldErrors).forEach(([key, value]) => {
    if (key === 'location.city') mapped.city = value;
    else if (key === 'location.country') mapped.country = value;
    else mapped[key] = value;
  });
  return mapped;
}
