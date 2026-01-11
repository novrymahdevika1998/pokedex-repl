import { Cache } from "../pokecache.js";

export class PokeAPI {
  private static readonly baseURL = `https://pokeapi.co/api/v2`;
  private cache = new Cache(60000);

  constructor() {}

  async fetchLocationAreas(pageURL?: string): Promise<ShallowLocations> {
    const cachedData = this.cache.get<ShallowLocations>(pageURL || 'location-areas');
    if (cachedData) {
      console.log('Cache hit for', pageURL || 'location-areas');
      return cachedData;
    }

    const url = pageURL ? pageURL : `${PokeAPI.baseURL}/location-area/?limit=20&offset=0`;

    const data = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    });
    const result = await data.json();

    this.cache.add<ShallowLocations>(pageURL || 'location-areas', result);

    return result;
  }

  async fetchLocationArea(locationName: string): Promise<Location> {
    const cachedData = this.cache.get<Location>(locationName);
    if (cachedData) {
      return cachedData;
    }

    const url = `${PokeAPI.baseURL}/location-area/${locationName}`;

    const data = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    });

    const result = await data.json();

    this.cache.add<Location>(locationName, result);

    return result;
  }

  async fetchPokemon(name: string): Promise<Pokemon> {
    const cachedData = this.cache.get<Pokemon>(name);
    if (cachedData) {
      return cachedData;
    }

    const url = `${PokeAPI.baseURL}/pokemon/${name}`;

    const data = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    });
    const result = await data.json();

    this.cache.add<Pokemon>(name, result);

    return result;
  }
}


export type ShallowLocations = {
  count: number;
  next: string | null;
  previous: string | null;
  results: { name: string, url: string }[];
}

export type Location = {
  game_index: number
  id: number
  location: { name: string, url: string }
  name: string
  names: { language: { name: string, url: string }, name: string }[]
  pokemon_encounters: { pokemon: { name: string, url: string }}[]
}

export type Pokemon = {
  base_experience: number
  height: number
  id: number
  is_default: boolean
  location_area_encounters: string
  name: string
  order: number
  weight: number;
  stats: { base_stat: number, effort: number, stat: { name: string, url: string }}[]
  types: { slot: number, type: { name: string, url: string }}[]
}