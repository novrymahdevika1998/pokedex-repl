import { PokeAPI } from "src/api/pokeapi";
import { State } from "src/state.js";

export async function commandMapB(state: State) {
  try {
    const data = await state.PokeAPI.fetchLocationAreas(state.previousLocationsURL);

    data.results.forEach((location) => {
      console.log(`${location.name}`);
    });

    state.nextLocationsURL = data.next ? data.next : "";
    state.previousLocationsURL = data.previous ? data.previous : "";
  } catch (error) {
    if (error instanceof Error) {
      console.error(`Error fetching location areas: ${error.message}`);
    }
  }
}