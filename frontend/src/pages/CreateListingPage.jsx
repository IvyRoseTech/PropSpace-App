import { useNavigate } from 'react-router-dom';
import { propertyApi } from '../api/properties';
import PropertyForm from '../components/property/PropertyForm';
import { getErrorMessage, getFieldErrors } from '../utils/errors';

export default function CreateListingPage() {
  const navigate = useNavigate();

  const handleSubmit = async (payload) => {
    try {
      const res = await propertyApi.create(payload);
      navigate(`/listings/${res.data.property._id}`);
    } catch (err) {
      const e = new Error(getErrorMessage(err));
      e.fieldErrors = mapServerFields(getFieldErrors(err));
      throw e;
    }
  };

  return (
    <div className="mx-auto max-w-2xl">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted">New listing</p>
      <h1 className="mt-2 mb-8 font-display text-3xl text-ink">Publish a property</h1>
      <PropertyForm onSubmit={handleSubmit} submitLabel="Publish listing" />
    </div>
  );
}

// Maps nested field paths like "location.city" -> "city" for the flat form
function mapServerFields(fieldErrors) {
  const mapped = {};
  Object.entries(fieldErrors).forEach(([key, value]) => {
    if (key === 'location.city') mapped.city = value;
    else if (key === 'location.country') mapped.country = value;
    else mapped[key] = value;
  });
  return mapped;
}
