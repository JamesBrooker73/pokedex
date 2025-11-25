import type { State } from "./state.js";
import { PokeAPI, type ShallowLocations } from "./pokeapi.js";

export async function commandMapb(state: State) {
  if (!state.prevLocationsURL) {
    console.log("you're on the first page");
    return;
  }
  const locations = await state.pokeAPI.fetchLocations(state.prevLocationsURL ?? undefined);
  state.nextLocationsURL = locations.next;
  state.prevLocationsURL = locations.previous;

  for (const location of locations.results) {
    console.log(`${location.name}`);
  }
  return;
  
}