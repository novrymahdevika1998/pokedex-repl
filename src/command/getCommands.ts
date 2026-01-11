import type { CLICommand } from "../state";
import { commandCatch } from "./command_catch.js";
import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { commandInspect } from "./command_inspect.js";
import { commandMap } from "./command_map.js";
import { commandMapB } from "./command_map_b.js";
import { commandExplore } from "./commmand_explore.js";

export function getCommands(): Record<string, CLICommand> {
  return {
    help: {
      name: "help",
      description: "Displays a help message",
      callback: commandHelp
    },
    exit: {
      name: "exit",
      description: "Exits the pokedex",
      callback: commandExit
    },
    map: {
      name: "map",
      description: "Displays a list of location areas",
      callback: commandMap
    },
    mapb: {
      name: "mapb",
      description: "Displays a list of location areas (B)",
      callback: commandMapB
    },
    explore: {
      name: "explore",
      description: "Explore a location area",
      callback: commandExplore
    },
    catch: {
      name: "catch",
      description: "Catch a Pokemon (Not implemented yet)",
      callback: commandCatch
    },
    inspect: {
      name: "inspect",
      description: "Inspect a caught Pokemon",
      callback: commandInspect
    }
  }
}