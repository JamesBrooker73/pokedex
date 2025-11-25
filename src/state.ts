import { createInterface, type Interface } from "readline";
import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { PokeAPI, Pokemon } from "./pokeapi.js";
import { commandMap } from "./command_map.js";
import { commandMapb } from "./command_mapb.js";
import { commandExplore } from "./command_explore.js";
import { commandCatch } from "./command_catch.js";
import { commandInspect } from "./command_inspect.js";
import { commandPokedex } from "./command_pokedex.js";

//Type that describes a command
export type CLICommand = {
  name: string,
  description: string,
  callback: (state: State, ...args: string[]) => Promise<void>;
}

export type State = {
  readline: Interface;
  commands: Record<string,CLICommand>;
  pokeAPI: PokeAPI;
  nextLocationsURL: string | null;
  prevLocationsURL: string | null;
  caughtPokemon: Record<string, Pokemon>;
}

export function initState(): State {
  const pokeAPI = new PokeAPI;

  return {
    readline: createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "James' pokedex > ",
     }),
    commands: {
      exit: {
        name: "exit",
        description: "Exits the pokedex",
        callback: commandExit
      },
      help: {
        name: "help",
        description: "Displays a help message",
        callback: commandHelp
      },
      map: {
        name: "map",
        description: "Displays the next 20 locations",
        callback: commandMap
      },
      mapb: {
        name: "mapb",
        description: "Displays the previous 20 locations",
        callback: commandMapb
      },
      explore: {
        name: "explore",
        description: "Displays the found pokemon in a given area",
        callback: commandExplore
      },
      catch: {
        name: "catch",
        description: "Tries to catch a pokemon",
        callback: commandCatch
      },
      inspect: {
        name: "inspect",
        description: "Inspect a pokemon you've caught",
        callback: commandInspect
      },
      pokedex: {
        name: "pokedex",
        description: "Displays all the pokemon you've caught",
        callback: commandPokedex
      }
    },
    pokeAPI: pokeAPI,
    nextLocationsURL: null,
    prevLocationsURL: null,
    caughtPokemon: {}
  };
  
}
