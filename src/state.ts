import { createInterface, type Interface } from "readline";
import { getCommands } from "./command/getCommands.js";
import { PokeAPI, Pokemon } from "./api/pokeapi.js";

export type State = {
  replInterface: Interface,
  commands: Record<string, CLICommand>,
  PokeAPI: PokeAPI,
  nextLocationsURL: string,
  previousLocationsURL: string,
  pokedex: Record<string, Pokemon>
}

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>
}

export function initState() {
  const replInterface = createInterface({ 
    input: process.stdin,
    output: process.stdout,
    prompt: 'Pokedex > ',
  })

  const commands = getCommands();

  return {
    replInterface,
    commands,
    PokeAPI: new PokeAPI(),
    nextLocationsURL: '',
    previousLocationsURL: '',
    pokedex: {}
  }
}

