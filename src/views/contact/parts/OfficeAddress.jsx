import { mapUrl } from '../../../utils/companies/MapLinkUtility';

function OfficeAddress({ office }) {
  return (
    <div>
      <h2 className="font-display text-lg font-bold text-ink">{office.name}</h2>
      <address className="mt-1 text-prose not-italic text-ink-body">
        {office.addressLines.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </address>
      <a
        href={mapUrl(office)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Get Directions to ${office.addressLines.join(', ')}`}
        className="text-link inline-flex min-h-control items-center text-base"
      >
        Get Directions
      </a>
    </div>
  );
}

export default OfficeAddress;
