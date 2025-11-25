import type { State } from "./state.js";

export async function commandInspect(state: State, ...args: string[]) {
  if (args.length !== 1) {
    throw new Error("you must provide a pokemon name to inspect");
  }
  const name = args[0];
  const pokemon = state.caughtPokemon[name];

  if (!pokemon) {
    console.log("You have not caught this pokemon and therefor can't inspect it!")
    return;
  }
  console.log(`Name: ${pokemon.name}`);
  console.log(`Height: ${pokemon.height}`);
  console.log(`Weight: ${pokemon.weight}`);
  console.log(`Stats:`);
  for (const stat of pokemon.stats) {
    console.log(` -${stat.stat.name}: ${stat.base_stat}`);
  }
  console.log(`Types:`);
  for (const type of pokemon.types) {
    console.log(` -${type.type.name}`);
  }

}