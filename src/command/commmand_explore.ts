import { State } from "../state.js";

export async function commandExplore(state: State, name: string) {
  console.log(`Exploring ${name}...`)
  try {
    const data = await state.PokeAPI.fetchLocationArea(name)

    console.log('Found Pokemon:\n')
    for (const encounter of data.pokemon_encounters) {
      console.log(`- ${encounter.pokemon.name}`);
    }
  } catch (error) {
    if (error instanceof Error) {
      console.error(`Error fetching location areas: ${error.message}`);
    }
  }
}