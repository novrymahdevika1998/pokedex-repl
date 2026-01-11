import { State } from "src/state.js";

export async function commandExit(state: State) {
  const { replInterface } = state;
  replInterface.close();
  console.log("Closing the Pokedex... Goodbye!")
  process.exit(0)
}