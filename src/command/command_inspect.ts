import { State } from "../state.js";

export async function commandInspect(state: State, ...args: string[]) {
  const name = args[0];
  if (!name) {
    console.error("Please provide a Pokemon name to inspect.");
    return;
  }

  const doesExist = state.pokedex[name];
  if (!doesExist) {
    console.error(`you have not caught that pokemon`);
    return;
  }

  console.log(`Name: ${doesExist.name}`);
  console.log(`Heihgt: ${doesExist.height}`);
  console.log(`Weight: ${doesExist.weight}`);
  console.log("Stats:")
  
  for (const stat of doesExist.stats) {
    console.log(`- ${stat.stat.name}: ${stat.base_stat}`);
  }

  console.log("Types:");
  for (const type of doesExist.types) {
    console.log(`- ${type.type.name}`);
  }
}