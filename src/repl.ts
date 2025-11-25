import type { State } from "./state.js";

export function cleanInput(input: string): string[] {
  return input
    .toLowerCase()
    .trim()
    .split(" ")
    .filter(x => x !== "");

}

export async function startREPL(state: State) {

  state.readline.prompt();

  state.readline.on('line', async (line) => {
    const cleanedWords = cleanInput(line);
    if (cleanedWords.length === 0) {
      state.readline.prompt();
      return;
    }

    const commandName = cleanedWords[0];
    const args = cleanedWords.slice(1);
    
    const cmd = state.commands[commandName];
    if (!cmd) {
      console.log(
        `Unknown command: "${commandName}". Type "help" for a list of commands.`,
      );
      state.readline.prompt();
      return;
    }

    try {
      await cmd.callback(state, ...args);
    } catch (e) {
      console.log(e);
    }
    
    state.readline.prompt();
  });

}



