import type { State } from "./state.js";
import { PokeAPI, type ShallowLocations } from "./pokeapi.js";

export async function commandMap(state: State) {
  const locations = await state.pokeAPI.fetchLocations(state.nextLocationsURL ?? undefined);
  state.nextLocationsURL = locations.next;
  state.prevLocationsURL = locations.previous;

  for (const location of locations.results) {
    console.log(`${location.name}`);
  }
  return;
  
}