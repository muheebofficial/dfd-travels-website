// Default destination photos (Unsplash License). An image URL saved in the admin panel takes priority.
const photos: Record<string, string> = {
  "jeddah": "1649225550897-2cd17a7d7180",
  "madinah": "1692566123227-0f68f1b9dac6",
  "dubai": "1745750434535-5943ef2fd31a",
  "doha": "1681139881629-f64c94cfc55a",
  "muscat": "1680181825817-838f9bf98e2b",
  "kuwait-city": "1674654561955-c5a4fa89d446",
  "istanbul": "1623621534850-d325a1980c7e",
  "cairo": "1566288623451-6807a7795ebe",
  "accra": "1742476126735-cba186771cf2",
  "guangzhou": "1585669666867-f4eee227eb04",
  "london": "1710794973330-9ecd4044a9f8",
  "frankfurt": "1780563920415-3214b4393e70",
  "nairobi": "1693902997450-7e912c0d3554",
  "addis-ababa": "1686143293611-85158a1a9370",
  "johannesburg": "1577948000111-9c970dfe3743",
  "casablanca": "1706203644187-a719449587bb",
};

export function destinationPhoto(d: { slug: string; image: string | null }) {
  if (d.image) return d.image;
  const id = photos[d.slug];
  return id ? `https://images.unsplash.com/photo-${id}?fm=jpg&q=75&w=1200&auto=format&fit=crop` : null;
}
