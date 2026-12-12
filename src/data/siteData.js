// VERIFIED (provided by client / public listing): name, address, phone, rating, hours.
export const DISCLAIMER = 'Portfolio demo. Not the official website of Singhai Granthalaya.'

export const business = {
  name: 'Singhai Granthalaya',
  address: 'Krishnaganj Chorha, Rabindranath Tagore Complex, Madhya Pradesh 470002',
  phoneDisplay: '094254 37060',
  phoneTel: '+919425437060',
  rating: 3.9,
  reviews: 140,
}

// index = JS getDay(): 0 = Sunday
export const hours = [
  { day: 'Sunday', open: null },
  { day: 'Monday', open: [10, 21] },
  { day: 'Tuesday', open: [10, 21] },
  { day: 'Wednesday', open: [10, 21] },
  { day: 'Thursday', open: [10, 21] },
  { day: 'Friday', open: [10, 21] },
  { day: 'Saturday', open: [10, 21] },
]

const q = encodeURIComponent(business.address)
export const telLink = `tel:${business.phoneTel}`
export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${q}`
export const mapsEmbed = `https://www.google.com/maps?q=${q}&output=embed`

const u = (id, w = 1400) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`
// Demo photos. If one is blank, swap the ID.
export const images = {
  hero: u('photo-1507842217343-583bb7270b66', 1200),
  strip: [
    u('photo-1481627834876-b7833e8f5570', 900),
    u('photo-1512820790803-83ca734da794', 900),
    u('photo-1495446815901-a7297e633e8d', 900),
  ],
}
