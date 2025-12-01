export interface Apartment {
  id: string;
  codeName: string;
  title: string;
  category: string;
  status: string;
  price: number;
  size: number | null;
  rooms: number | null;
  address: string;
  location: {
    lat: number;
    lon: number;
  } | null;
  summary: string;
  amenities: string[];
  unknowns: string[];
  link: string;
}
