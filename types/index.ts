// Common base fields present on most resources
export interface SWResourceBase {
  url: string;
  created: string; // ISO 8601 datetime
  edited: string; // ISO 8601 datetime
}

// Root listing of resource endpoints
export interface RootResources {
  films: string;
  people: string;
  planets: string;
  species: string;
  starships: string;
  vehicles: string;
}

// People
export interface Person extends SWResourceBase {
  name: string;
  height: string; // in centimeters (stringified number)
  mass: string; // in kilograms (stringified number)
  hair_color: string;
  skin_color: string;
  eye_color: string;
  birth_year: string; // e.g., "19BBY"
  gender: string; // e.g., "male" | "female" | "unknown" | "n/a"
  homeworld: string; // URL to Planet
  films: string[]; // URLs to Film
  species: string[]; // URLs to Species
  vehicles: string[]; // URLs to Vehicle
  starships: string[]; // URLs to Starship
}

// Films
export interface Film extends SWResourceBase {
  title: string;
  episode_id: number;
  opening_crawl: string;
  director: string;
  producer: string; // comma-separated names
  release_date: string; // ISO date (YYYY-MM-DD)
  characters: string[]; // URLs to People
  planets: string[]; // URLs to Planets
  starships: string[]; // URLs to Starships
  vehicles: string[]; // URLs to Vehicles
  species: string[]; // URLs to Species
}

// Starships
export interface Starship extends SWResourceBase {
  name: string;
  model: string;
  manufacturer: string; // comma-separated
  cost_in_credits: string; // stringified number
  length: string; // meters (stringified number)
  max_atmosphering_speed: string; // may be "n/a"
  crew: string; // stringified number or ranges
  passengers: string; // stringified number
  cargo_capacity: string; // stringified number (kg)
  consumables: string; // e.g., "3 years"
  hyperdrive_rating: string; // stringified number, e.g., "4.0"
  MGLT: string; // stringified number
  starship_class: string;
  pilots: string[]; // URLs to People
  films: string[]; // URLs to Films
}

// Vehicles
export interface Vehicle extends SWResourceBase {
  name: string;
  model: string;
  manufacturer: string; // comma-separated
  cost_in_credits: string; // stringified number
  length: string; // meters (stringified number)
  max_atmosphering_speed: string;
  crew: string; // stringified number or ranges
  passengers: string; // stringified number
  cargo_capacity: string; // stringified number (kg)
  consumables: string; // e.g., "2 months"
  vehicle_class: string;
  pilots: string[]; // URLs to People
  films: string[]; // URLs to Films
}

// Species
export interface Species extends SWResourceBase {
  name: string;
  classification: string;
  designation: string;
  average_height: string; // in centimeters (stringified number)
  skin_colors: string; // comma-separated
  hair_colors: string; // comma-separated
  eye_colors: string; // comma-separated
  average_lifespan: string; // in years (stringified number)
  homeworld: string; // URL to Planet or possibly null/empty
  language: string;
  people: string[]; // URLs to People
  films: string[]; // URLs to Films
}

// Planets
export interface Planet extends SWResourceBase {
  name: string;
  rotation_period: string; // hours (stringified number)
  orbital_period: string; // days (stringified number)
  diameter: string; // kilometers (stringified number)
  climate: string; // comma-separated
  gravity: string; // e.g., "1 standard"
  terrain: string; // comma-separated
  surface_water: string; // percentage (stringified number)
  population: string; // stringified number
  residents: string[]; // URLs to People
  films: string[]; // URLs to Films
}

// Collections (list endpoints) typically return paginated structures in classic SWAPI.
// SWAPI Reborn often serves static lists; if pagination exists, this is a helpful generic:
export interface PaginatedResult<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

// Utility functions for extracting IDs from URLs
export const extractIdFromUrl = (url: string): string => {
  const matches = url.match(/\/(\d+)\/?$/);
  return matches ? matches[1] : '';
};

export const formatReleaseDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

export const formatOpeningCrawl = (text: string): string => {
  return text.replace(/\\r\\n/g, '\n');
};
