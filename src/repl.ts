import { initState } from "./state.js";

export function cleanInput(input: string): string[] {
  const arr = input.trim().split(" ");

  return arr.map((el) => el.toLowerCase());
}

export function startREPL(state: ReturnType<typeof initState>) {
  const { replInterface, commands } = state;

  replInterface.prompt();

  replInterface.on("line", async (line) => {
    const words = cleanInput(line);

    if (line.length == 0) {
      replInterface.prompt();
      return;
    }

    const commandsName = words[0];
    const args = words.slice(1);

    const cmd = commands[commandsName];

    if (!cmd) {
      console.log(`Unknown command: ${commandsName}`);
      replInterface.prompt();
      return;
    }

    try {
      await cmd.callback(state, ...args);
    } catch (error) {
      if (error instanceof Error) {
        console.error(`Error: ${error.message}`);
      } else {
        console.error('An unknown error occurred');
      }
    }

    replInterface.prompt();
  });
}
