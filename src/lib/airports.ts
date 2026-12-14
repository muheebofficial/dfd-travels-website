export type Airport = { code: string; city: string; name: string; country: string; lat: number; lon: number; region: "NG" | "AF" | "ME" | "EU" | "AS" | "NA" };

export const airports: Airport[] = [
  // Nigeria
  { code: "LOS", city: "Lagos", name: "Murtala Muhammed Intl", country: "Nigeria", lat: 6.5774, lon: 3.3212, region: "NG" },
  { code: "ABV", city: "Abuja", name: "Nnamdi Azikiwe Intl", country: "Nigeria", lat: 9.0068, lon: 7.2632, region: "NG" },
  { code: "KAN", city: "Kano", name: "Mallam Aminu Kano Intl", country: "Nigeria", lat: 12.0476, lon: 8.5246, region: "NG" },
  { code: "PHC", city: "Port Harcourt", name: "Port Harcourt Intl", country: "Nigeria", lat: 5.0155, lon: 6.9496, region: "NG" },
  { code: "ENU", city: "Enugu", name: "Akanu Ibiam Intl", country: "Nigeria", lat: 6.4743, lon: 7.5619, region: "NG" },
  { code: "KAD", city: "Kaduna", name: "Kaduna Airport", country: "Nigeria", lat: 10.696, lon: 7.3201, region: "NG" },
  { code: "MIU", city: "Maiduguri", name: "Maiduguri Intl", country: "Nigeria", lat: 11.8553, lon: 13.081, region: "NG" },
  { code: "SKO", city: "Sokoto", name: "Sadiq Abubakar III Intl", country: "Nigeria", lat: 12.9163, lon: 5.2072, region: "NG" },
  { code: "ILR", city: "Ilorin", name: "Ilorin Intl", country: "Nigeria", lat: 8.4402, lon: 4.4939, region: "NG" },
  // Middle East
  { code: "JED", city: "Jeddah", name: "King Abdulaziz Intl", country: "Saudi Arabia", lat: 21.6796, lon: 39.1565, region: "ME" },
  { code: "MED", city: "Madinah", name: "Prince Mohammad bin Abdulaziz Intl", country: "Saudi Arabia", lat: 24.5534, lon: 39.7051, region: "ME" },
  { code: "RUH", city: "Riyadh", name: "King Khalid Intl", country: "Saudi Arabia", lat: 24.9578, lon: 46.6989, region: "ME" },
  { code: "DXB", city: "Dubai", name: "Dubai Intl", country: "United Arab Emirates", lat: 25.2532, lon: 55.3657, region: "ME" },
  { code: "AUH", city: "Abu Dhabi", name: "Zayed Intl", country: "United Arab Emirates", lat: 24.433, lon: 54.6511, region: "ME" },
  { code: "DOH", city: "Doha", name: "Hamad Intl", country: "Qatar", lat: 25.2731, lon: 51.6081, region: "ME" },
  { code: "MCT", city: "Muscat", name: "Muscat Intl", country: "Oman", lat: 23.5933, lon: 58.2844, region: "ME" },
  { code: "KWI", city: "Kuwait City", name: "Kuwait Intl", country: "Kuwait", lat: 29.2266, lon: 47.9689, region: "ME" },
  { code: "IST", city: "Istanbul", name: "Istanbul Airport", country: "Turkey", lat: 41.2753, lon: 28.7519, region: "EU" },
  // Africa
  { code: "CAI", city: "Cairo", name: "Cairo Intl", country: "Egypt", lat: 30.1219, lon: 31.4056, region: "AF" },
  { code: "ACC", city: "Accra", name: "Kotoka Intl", country: "Ghana", lat: 5.6052, lon: -0.1668, region: "AF" },
  { code: "NBO", city: "Nairobi", name: "Jomo Kenyatta Intl", country: "Kenya", lat: -1.3192, lon: 36.9278, region: "AF" },
  { code: "ADD", city: "Addis Ababa", name: "Bole Intl", country: "Ethiopia", lat: 8.9779, lon: 38.7993, region: "AF" },
  { code: "JNB", city: "Johannesburg", name: "O. R. Tambo Intl", country: "South Africa", lat: -26.1337, lon: 28.242, region: "AF" },
  { code: "CMN", city: "Casablanca", name: "Mohammed V Intl", country: "Morocco", lat: 33.3675, lon: -7.5898, region: "AF" },
  { code: "KGL", city: "Kigali", name: "Kigali Intl", country: "Rwanda", lat: -1.9686, lon: 30.1395, region: "AF" },
  // Europe
  { code: "LHR", city: "London", name: "Heathrow", country: "United Kingdom", lat: 51.47, lon: -0.4543, region: "EU" },
  { code: "FRA", city: "Frankfurt", name: "Frankfurt Airport", country: "Germany", lat: 50.0379, lon: 8.5622, region: "EU" },
  { code: "CDG", city: "Paris", name: "Charles de Gaulle", country: "France", lat: 49.0097, lon: 2.5479, region: "EU" },
  { code: "AMS", city: "Amsterdam", name: "Schiphol", country: "Netherlands", lat: 52.3105, lon: 4.7683, region: "EU" },
  // Asia
  { code: "CAN", city: "Guangzhou", name: "Baiyun Intl", country: "China", lat: 23.3924, lon: 113.2988, region: "AS" },
  { code: "DEL", city: "Delhi", name: "Indira Gandhi Intl", country: "India", lat: 28.5562, lon: 77.1, region: "AS" },
  { code: "BOM", city: "Mumbai", name: "Chhatrapati Shivaji Maharaj Intl", country: "India", lat: 19.0896, lon: 72.8656, region: "AS" },
  // North America
  { code: "JFK", city: "New York", name: "John F. Kennedy Intl", country: "United States", lat: 40.6413, lon: -73.7781, region: "NA" },
  { code: "YYZ", city: "Toronto", name: "Pearson Intl", country: "Canada", lat: 43.6777, lon: -79.6248, region: "NA" },
];

export const airportByCode = (code: string) => airports.find((a) => a.code === code.toUpperCase());

export function distanceKm(a: Airport, b: Airport) {
  const R = 6371;
  const rad = (d: number) => (d * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat);
  const dLon = rad(b.lon - a.lon);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
