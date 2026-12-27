// Opens the address in the phone's map app, or in Google Maps in a browser.
export const mapUrl = (office) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(office.addressLines.join(', '))}`;
