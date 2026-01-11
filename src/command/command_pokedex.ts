import { State } from "../state.js";

export function commandPokedex(state: State) {
  console.log("Your Pokedex:");
  for (const pokemonName in state.pokedex) {
    console.log(`- ${pokemonName}`);
  }
}