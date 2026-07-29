export interface CityEntry {
  city: string
  country: string
  timezone: string
  label: string
}

export const cities: CityEntry[] = [
  { city: 'Mumbai', country: 'India', timezone: 'Asia/Kolkata', label: 'Mumbai, India (IST)' },
  { city: 'Delhi', country: 'India', timezone: 'Asia/Kolkata', label: 'Delhi, India (IST)' },
  { city: 'Bangalore', country: 'India', timezone: 'Asia/Kolkata', label: 'Bangalore, India (IST)' },
  { city: 'Chennai', country: 'India', timezone: 'Asia/Kolkata', label: 'Chennai, India (IST)' },
  { city: 'Hyderabad', country: 'India', timezone: 'Asia/Kolkata', label: 'Hyderabad, India (IST)' },
  { city: 'Kolkata', country: 'India', timezone: 'Asia/Kolkata', label: 'Kolkata, India (IST)' },
  { city: 'Ahmedabad', country: 'India', timezone: 'Asia/Kolkata', label: 'Ahmedabad, India (IST)' },
  { city: 'Pune', country: 'India', timezone: 'Asia/Kolkata', label: 'Pune, India (IST)' },
  { city: 'Jaipur', country: 'India', timezone: 'Asia/Kolkata', label: 'Jaipur, India (IST)' },
  { city: 'Lucknow', country: 'India', timezone: 'Asia/Kolkata', label: 'Lucknow, India (IST)' },
  { city: 'New York', country: 'United States', timezone: 'America/New_York', label: 'New York, USA (EST)' },
  { city: 'Los Angeles', country: 'United States', timezone: 'America/Los_Angeles', label: 'Los Angeles, USA (PST)' },
  { city: 'Chicago', country: 'United States', timezone: 'America/Chicago', label: 'Chicago, USA (CST)' },
  { city: 'San Francisco', country: 'United States', timezone: 'America/Los_Angeles', label: 'San Francisco, USA (PST)' },
  { city: 'Seattle', country: 'United States', timezone: 'America/Los_Angeles', label: 'Seattle, USA (PST)' },
  { city: 'Boston', country: 'United States', timezone: 'America/New_York', label: 'Boston, USA (EST)' },
  { city: 'Miami', country: 'United States', timezone: 'America/New_York', label: 'Miami, USA (EST)' },
  { city: 'Denver', country: 'United States', timezone: 'America/Denver', label: 'Denver, USA (MST)' },
  { city: 'Phoenix', country: 'United States', timezone: 'America/Phoenix', label: 'Phoenix, USA (MST)' },
  { city: 'Houston', country: 'United States', timezone: 'America/Chicago', label: 'Houston, USA (CST)' },
  { city: 'London', country: 'United Kingdom', timezone: 'Europe/London', label: 'London, UK (GMT/BST)' },
  { city: 'Paris', country: 'France', timezone: 'Europe/Paris', label: 'Paris, France (CET)' },
  { city: 'Berlin', country: 'Germany', timezone: 'Europe/Berlin', label: 'Berlin, Germany (CET)' },
  { city: 'Madrid', country: 'Spain', timezone: 'Europe/Madrid', label: 'Madrid, Spain (CET)' },
  { city: 'Rome', country: 'Italy', timezone: 'Europe/Rome', label: 'Rome, Italy (CET)' },
  { city: 'Amsterdam', country: 'Netherlands', timezone: 'Europe/Amsterdam', label: 'Amsterdam, Netherlands (CET)' },
  { city: 'Brussels', country: 'Belgium', timezone: 'Europe/Brussels', label: 'Brussels, Belgium (CET)' },
  { city: 'Stockholm', country: 'Sweden', timezone: 'Europe/Stockholm', label: 'Stockholm, Sweden (CET)' },
  { city: 'Oslo', country: 'Norway', timezone: 'Europe/Oslo', label: 'Oslo, Norway (CET)' },
  { city: 'Copenhagen', country: 'Denmark', timezone: 'Europe/Copenhagen', label: 'Copenhagen, Denmark (CET)' },
  { city: 'Vienna', country: 'Austria', timezone: 'Europe/Vienna', label: 'Vienna, Austria (CET)' },
  { city: 'Zurich', country: 'Switzerland', timezone: 'Europe/Zurich', label: 'Zurich, Switzerland (CET)' },
  { city: 'Warsaw', country: 'Poland', timezone: 'Europe/Warsaw', label: 'Warsaw, Poland (CET)' },
  { city: 'Prague', country: 'Czech Republic', timezone: 'Europe/Prague', label: 'Prague, Czech Republic (CET)' },
  { city: 'Tokyo', country: 'Japan', timezone: 'Asia/Tokyo', label: 'Tokyo, Japan (JST)' },
  { city: 'Osaka', country: 'Japan', timezone: 'Asia/Tokyo', label: 'Osaka, Japan (JST)' },
  { city: 'Seoul', country: 'South Korea', timezone: 'Asia/Seoul', label: 'Seoul, South Korea (KST)' },
  { city: 'Shanghai', country: 'China', timezone: 'Asia/Shanghai', label: 'Shanghai, China (CST)' },
  { city: 'Beijing', country: 'China', timezone: 'Asia/Shanghai', label: 'Beijing, China (CST)' },
  { city: 'Hong Kong', country: 'China', timezone: 'Asia/Hong_Kong', label: 'Hong Kong, China (HKT)' },
  { city: 'Singapore', country: 'Singapore', timezone: 'Asia/Singapore', label: 'Singapore (SGT)' },
  { city: 'Dubai', country: 'UAE', timezone: 'Asia/Dubai', label: 'Dubai, UAE (GST)' },
  { city: 'Abu Dhabi', country: 'UAE', timezone: 'Asia/Dubai', label: 'Abu Dhabi, UAE (GST)' },
  { city: 'Doha', country: 'Qatar', timezone: 'Asia/Qatar', label: 'Doha, Qatar (AST)' },
  { city: 'Riyadh', country: 'Saudi Arabia', timezone: 'Asia/Riyadh', label: 'Riyadh, Saudi Arabia (AST)' },
  { city: 'Muscat', country: 'Oman', timezone: 'Asia/Muscat', label: 'Muscat, Oman (GST)' },
  { city: 'Kuwait City', country: 'Kuwait', timezone: 'Asia/Kuwait', label: 'Kuwait City (AST)' },
  { city: 'Sydney', country: 'Australia', timezone: 'Australia/Sydney', label: 'Sydney, Australia (AEST)' },
  { city: 'Melbourne', country: 'Australia', timezone: 'Australia/Melbourne', label: 'Melbourne, Australia (AEST)' },
  { city: 'Brisbane', country: 'Australia', timezone: 'Australia/Brisbane', label: 'Brisbane, Australia (AEST)' },
  { city: 'Perth', country: 'Australia', timezone: 'Australia/Perth', label: 'Perth, Australia (AWST)' },
  { city: 'Auckland', country: 'New Zealand', timezone: 'Pacific/Auckland', label: 'Auckland, New Zealand (NZST)' },
  { city: 'Wellington', country: 'New Zealand', timezone: 'Pacific/Auckland', label: 'Wellington, New Zealand (NZST)' },
  { city: 'Toronto', country: 'Canada', timezone: 'America/Toronto', label: 'Toronto, Canada (EST)' },
  { city: 'Vancouver', country: 'Canada', timezone: 'America/Vancouver', label: 'Vancouver, Canada (PST)' },
  { city: 'Montreal', country: 'Canada', timezone: 'America/Toronto', label: 'Montreal, Canada (EST)' },
  { city: 'São Paulo', country: 'Brazil', timezone: 'America/Sao_Paulo', label: 'São Paulo, Brazil (BRT)' },
  { city: 'Rio de Janeiro', country: 'Brazil', timezone: 'America/Sao_Paulo', label: 'Rio de Janeiro, Brazil (BRT)' },
  { city: 'Buenos Aires', country: 'Argentina', timezone: 'America/Argentina/Buenos_Aires', label: 'Buenos Aires, Argentina (ART)' },
  { city: 'Santiago', country: 'Chile', timezone: 'America/Santiago', label: 'Santiago, Chile (CLT)' },
  { city: 'Mexico City', country: 'Mexico', timezone: 'America/Mexico_City', label: 'Mexico City, Mexico (CST)' },
  { city: 'Bogotá', country: 'Colombia', timezone: 'America/Bogota', label: 'Bogotá, Colombia (COT)' },
  { city: 'Lima', country: 'Peru', timezone: 'America/Lima', label: 'Lima, Peru (PET)' },
  { city: 'Cairo', country: 'Egypt', timezone: 'Africa/Cairo', label: 'Cairo, Egypt (EET)' },
  { city: 'Cape Town', country: 'South Africa', timezone: 'Africa/Johannesburg', label: 'Cape Town, South Africa (SAST)' },
  { city: 'Lagos', country: 'Nigeria', timezone: 'Africa/Lagos', label: 'Lagos, Nigeria (WAT)' },
  { city: 'Nairobi', country: 'Kenya', timezone: 'Africa/Nairobi', label: 'Nairobi, Kenya (EAT)' },
  { city: 'Istanbul', country: 'Turkey', timezone: 'Europe/Istanbul', label: 'Istanbul, Turkey (TRT)' },
  { city: 'Moscow', country: 'Russia', timezone: 'Europe/Moscow', label: 'Moscow, Russia (MSK)' },
  { city: 'Bangkok', country: 'Thailand', timezone: 'Asia/Bangkok', label: 'Bangkok, Thailand (ICT)' },
  { city: 'Jakarta', country: 'Indonesia', timezone: 'Asia/Jakarta', label: 'Jakarta, Indonesia (WIB)' },
  { city: 'Manila', country: 'Philippines', timezone: 'Asia/Manila', label: 'Manila, Philippines (PST)' },
  { city: 'Hanoi', country: 'Vietnam', timezone: 'Asia/Ho_Chi_Minh', label: 'Hanoi, Vietnam (ICT)' },
  { city: 'Tel Aviv', country: 'Israel', timezone: 'Asia/Jerusalem', label: 'Tel Aviv, Israel (IST)' },
  { city: 'Johannesburg', country: 'South Africa', timezone: 'Africa/Johannesburg', label: 'Johannesburg, South Africa (SAST)' },
  { city: 'Athens', country: 'Greece', timezone: 'Europe/Athens', label: 'Athens, Greece (EET)' },
  { city: 'Lisbon', country: 'Portugal', timezone: 'Europe/Lisbon', label: 'Lisbon, Portugal (WET)' },
  { city: 'Dublin', country: 'Ireland', timezone: 'Europe/Dublin', label: 'Dublin, Ireland (GMT)' },
  { city: 'Edinburgh', country: 'United Kingdom', timezone: 'Europe/London', label: 'Edinburgh, UK (GMT/BST)' },
  { city: 'Helsinki', country: 'Finland', timezone: 'Europe/Helsinki', label: 'Helsinki, Finland (EET)' },
  { city: 'Reykjavik', country: 'Iceland', timezone: 'Atlantic/Reykjavik', label: 'Reykjavik, Iceland (GMT)' },
]

export function searchCities(query: string): CityEntry[] {
  const q = query.toLowerCase().trim()
  if (!q) return cities.slice(0, 10)
  return cities
    .filter(
      (c) =>
        c.city.toLowerCase().includes(q) ||
        c.country.toLowerCase().includes(q) ||
        c.timezone.toLowerCase().includes(q)
    )
    .slice(0, 15)
}
