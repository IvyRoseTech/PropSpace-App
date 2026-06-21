import { Link } from 'react-router-dom';
import { formatPrice } from '../../utils/errors';

const PLACEHOLDER_IMG =
  'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="280" viewBox="0 0 400 280"%3E%3Crect width="400" height="280" fill="%23D8DCE3"/%3E%3Ctext x="50%25" y="50%25" font-family="monospace" font-size="14" fill="%238A8F98" text-anchor="middle" dy=".3em"%3ENo image provided%3C/text%3E%3C/svg%3E';

export default function PropertyCard({ property }) {
  const cover = property.images?.[0] || PLACEHOLDER_IMG;

  return (
    <Link
      to={`/listings/${property._id}`}
      className="group block overflow-hidden rounded border border-line bg-white transition-shadow hover:shadow-md"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-line">
        <img
          src={cover}
          alt={property.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          onError={(e) => {
            e.currentTarget.src = PLACEHOLDER_IMG;
          }}
        />
        <div className="absolute left-0 top-3 -translate-x-1 bg-clay px-3 py-1 font-mono text-xs font-medium uppercase tracking-wider text-paper shadow">
          {formatPrice(property.price)}
          {property.listingPurpose === 'rent' && <span className="opacity-80"> /mo</span>}
        </div>
        <div className="absolute right-3 top-3 rounded-sm border border-line bg-paper/90 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-ink">
          {property.propertyType}
        </div>
      </div>

      <div className="flex flex-col gap-1.5 p-4">
        <h3 className="font-display text-lg font-medium leading-tight text-ink line-clamp-1">
          {property.title}
        </h3>
        <p className="font-mono text-xs uppercase tracking-wider text-muted">
          {property.location?.city}, {property.location?.country}
        </p>
        <p className="text-sm text-ink/70 line-clamp-2">{property.description}</p>
      </div>
    </Link>
  );
}
