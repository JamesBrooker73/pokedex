import type { State } from "./state.js";

export async function commandExplore(state: State, ...args: string[]) {
   if (args.length !== 1) {
    throw new Error("you must provide a location name");
  }

  const result = await state.pokeAPI.fetchLocation(args[0]);
  
  console.log("Found Pokemon:\n")
  for (const encounter of result.pokemon_encounters) {
    console.log(`- ${encounter.pokemon.name}`);
  }
  
  return;
  
}