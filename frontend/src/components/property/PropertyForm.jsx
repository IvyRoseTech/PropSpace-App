import { useState } from 'react';
import Button from '../ui/Button';
import InputField from '../ui/InputField';
import SelectField from '../ui/SelectField';

const PROPERTY_TYPES = ['Apartment', 'House', 'Studio'];
const PURPOSES = ['rent', 'sale'];

const EMPTY = {
  title: '',
  description: '',
  price: '',
  city: '',
  country: '',
  propertyType: 'Apartment',
  listingPurpose: 'rent',
  images: '',
};

export default function PropertyForm({ initialValues, onSubmit, submitLabel = 'Publish listing' }) {
  const [values, setValues] = useState(() => ({ ...EMPTY, ...initialValues }));
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (values.title.trim().length < 3) next.title = 'Title must be at least 3 characters';
    if (values.description.trim().length < 10)
      next.description = 'Description must be at least 10 characters';
    if (values.price === '' || Number(values.price) < 0)
      next.price = 'Enter a valid, non-negative price';
    if (!values.city.trim()) next.city = 'City is required';
    if (!values.country.trim()) next.country = 'Country is required';

    const imageList = values.images
      .split(/[\n,]/)
      .map((url) => url.trim())
      .filter(Boolean);
    for (const url of imageList) {
      if (!/^https?:\/\//i.test(url)) {
        next.images = 'Each image must be a valid http(s) URL';
        break;
      }
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    if (!validate()) return;

    const payload = {
      title: values.title.trim(),
      description: values.description.trim(),
      price: Number(values.price),
      location: { city: values.city.trim(), country: values.country.trim() },
      propertyType: values.propertyType,
      listingPurpose: values.listingPurpose,
      images: values.images
        .split(/[\n,]/)
        .map((url) => url.trim())
        .filter(Boolean),
    };

    setSubmitting(true);
    try {
      await onSubmit(payload);
    } catch (err) {
      setFormError(err.message || 'Failed to save listing. Please try again.');
      if (err.fieldErrors) setErrors((prev) => ({ ...prev, ...err.fieldErrors }));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 rounded border border-line bg-white p-6">
      {formError && (
        <div className="rounded-sm border border-clay/40 bg-clay/5 px-3 py-2 text-sm text-clay">
          {formError}
        </div>
      )}

      <InputField
        label="Title"
        name="title"
        value={values.title}
        onChange={handleChange}
        error={errors.title}
        required
        placeholder="e.g. Sunlit 2-bedroom apartment near Akwa"
      />

      <InputField
        label="Description"
        name="description"
        as="textarea"
        rows={5}
        value={values.description}
        onChange={handleChange}
        error={errors.description}
        required
        placeholder="Describe the property, its features, and surroundings"
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <InputField
          label="Price (USD)"
          name="price"
          type="number"
          min="0"
          value={values.price}
          onChange={handleChange}
          error={errors.price}
          required
          placeholder="e.g. 450"
        />
        <SelectField
          label="Listing purpose"
          name="listingPurpose"
          value={values.listingPurpose}
          onChange={handleChange}
          options={PURPOSES.map((p) => ({ value: p, label: p === 'rent' ? 'For rent' : 'For sale' }))}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <InputField
          label="City"
          name="city"
          value={values.city}
          onChange={handleChange}
          error={errors.city}
          required
          placeholder="e.g. Douala"
        />
        <InputField
          label="Country"
          name="country"
          value={values.country}
          onChange={handleChange}
          error={errors.country}
          required
          placeholder="e.g. Cameroon"
        />
      </div>

      <SelectField
        label="Property type"
        name="propertyType"
        value={values.propertyType}
        onChange={handleChange}
        options={PROPERTY_TYPES.map((t) => ({ value: t, label: t }))}
      />

      <InputField
        label="Image URLs"
        name="images"
        as="textarea"
        rows={3}
        value={values.images}
        onChange={handleChange}
        error={errors.images}
        placeholder="One URL per line or comma-separated"
      />

      <Button type="submit" loading={submitting} className="self-start">
        {submitLabel}
      </Button>
    </form>
  );
}
