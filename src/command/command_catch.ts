import { State } from "../state.js";

export async function commandCatch(state: State, name: string) {
  if (!name) {
    console.error("Please provide a Pokemon name to catch.");
    return;
  }
  
  console.log(`Throwing a Pokeball at ${name}...`);

  const data = await state.PokeAPI.fetchPokemon(name);

  const res = Math.floor(Math.random() * data.base_experience)
  
  if (res > 40) {
    console.log(`${name} escaped!`);
    return;
  }

  console.log(`${name} was caught!`);
  state.pokedex[data.name] = data;
}