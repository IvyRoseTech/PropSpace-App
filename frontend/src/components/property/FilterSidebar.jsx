import { useState } from 'react';
import Button from '../ui/Button';
import InputField from '../ui/InputField';
import SelectField from '../ui/SelectField';

const PROPERTY_TYPES = ['', 'Apartment', 'House', 'Studio'];
const PURPOSES = ['', 'rent', 'sale'];

export default function FilterSidebar({ initialFilters, onApply }) {
  const [filters, setFilters] = useState(initialFilters);

  const handleChange = (e) => {
    setFilters((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onApply(filters);
  };

  const handleReset = () => {
    const cleared = { city: '', minPrice: '', maxPrice: '', propertyType: '', listingPurpose: '' };
    setFilters(cleared);
    onApply(cleared);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 rounded border border-line bg-white p-5">
      <h2 className="font-display text-lg text-ink">Filters</h2>

      <InputField
        label="City"
        name="city"
        value={filters.city}
        onChange={handleChange}
        placeholder="e.g. Douala"
      />

      <div className="grid grid-cols-2 gap-3">
        <InputField
          label="Min price"
          name="minPrice"
          type="number"
          min="0"
          value={filters.minPrice}
          onChange={handleChange}
          placeholder="0"
        />
        <InputField
          label="Max price"
          name="maxPrice"
          type="number"
          min="0"
          value={filters.maxPrice}
          onChange={handleChange}
          placeholder="Any"
        />
      </div>

      <SelectField
        label="Property type"
        name="propertyType"
        value={filters.propertyType}
        onChange={handleChange}
        options={PROPERTY_TYPES.map((t) => ({ value: t, label: t || 'Any type' }))}
      />

      <SelectField
        label="Purpose"
        name="listingPurpose"
        value={filters.listingPurpose}
        onChange={handleChange}
        options={PURPOSES.map((p) => ({
          value: p,
          label: p ? (p === 'rent' ? 'For rent' : 'For sale') : 'Any purpose',
        }))}
      />

      <div className="flex gap-2 pt-1">
        <Button type="submit" className="flex-1">
          Apply
        </Button>
        <Button type="button" variant="secondary" onClick={handleReset}>
          Reset
        </Button>
      </div>
    </form>
  );
}
