/*
 * Single source of truth for dealership identity / NAP (name, address, phone).
 * Everything is a placeholder but structured so a real store can swap values
 * in one place. Used by Header, Footer, Contact, Location map, etc.
 */
export const site = {
  name: 'Meridian Audi',
  brand: 'Audi',
  city: 'Seattle, WA',
  tagline: 'Seattle’s home for the four rings.',
  phone: '(206) 555-0142',
  phoneHref: 'tel:+12065550142',
  salesEmail: 'sales@meridianaudi.com',
  serviceEmail: 'service@meridianaudi.com',
  address: {
    street: '1200 Westlake Avenue N',
    line2: 'Seattle, WA 98109',
  },
  // Placeholder Seattle coordinates for the map embed (South Lake Union area).
  mapsEmbedSrc:
    'https://www.google.com/maps?q=1200+Westlake+Ave+N,+Seattle,+WA+98109&output=embed',
  mapsLink: 'https://maps.google.com/?q=1200+Westlake+Ave+N,+Seattle,+WA+98109',
  hours: {
    sales: [
      { day: 'Mon – Fri', time: '9:00 AM – 8:00 PM' },
      { day: 'Saturday', time: '9:00 AM – 6:00 PM' },
      { day: 'Sunday', time: '10:00 AM – 5:00 PM' },
    ],
    service: [
      { day: 'Mon – Fri', time: '7:00 AM – 6:00 PM' },
      { day: 'Saturday', time: '8:00 AM – 4:00 PM' },
      { day: 'Sunday', time: 'Closed' },
    ],
  },
  social: [
    { label: 'Instagram', href: '#' },
    { label: 'Facebook', href: '#' },
    { label: 'YouTube', href: '#' },
    { label: 'LinkedIn', href: '#' },
  ],
  // Static, clearly-placeholder aggregate rating (would be a live Google feed in prod).
  rating: { score: 4.9, count: 1284 },
};

export const navLinks = [
  { label: 'Inventory', to: '/inventory' },
  { label: 'Financing', to: '/financing' },
  { label: 'Service & Parts', to: '/service' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];
