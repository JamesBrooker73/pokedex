import { Cache } from "./pokecache.js";
export class PokeAPI {
    static baseURL = "https://pokeapi.co/api/v2";
    #cache;
    constructor() {
        this.#cache = new Cache(60000);
    }
    async fetchLocations(pageURL) {
        const url = pageURL ?? `${PokeAPI.baseURL}/location-area`;
        const cached = this.#cache.get(url);
        if (cached !== undefined) {
            console.log("Using cached data!");
            return cached;
        }
        try {
            const response = await fetch(url, {
                method: "GET",
            });
            if (!response.ok) {
                throw new Error(`${response.status} ${response.statusText}`);
            }
            const locations = await response.json();
            this.#cache.add(url, locations);
            return locations;
        }
        catch (e) {
            throw new Error(`Error fetching locations: ${e.message}`);
        }
    }
    async fetchLocation(locationName) {
        const url = `${PokeAPI.baseURL}/location-area/${locationName}`;
        const cached = this.#cache.get(url);
        if (cached !== undefined) {
            console.log("Using cached data!");
            return cached;
        }
        try {
            const resp = await fetch(url);
            if (!resp.ok) {
                throw new Error(`${resp.status} ${resp.statusText}`);
            }
            const location = await resp.json();
            return location;
        }
        catch (e) {
            throw new Error(`Error fetching location '${locationName}': ${e.message}`);
        }
    }
    async fetchPokemon(pokemonName) {
        const url = `${PokeAPI.baseURL}/pokemon/${pokemonName}`;
        const cached = this.#cache.get(url);
        if (cached !== undefined) {
            console.log("Using cached data!");
            return cached;
        }
        try {
            const resp = await fetch(url);
            if (!resp.ok) {
                throw new Error(`${resp.status} ${resp.statusText}`);
            }
            const pokemon = await resp.json();
            return pokemon;
        }
        catch (e) {
            throw new Error(`Error fetching pokemon '${pokemonName}': ${e.message}`);
        }
    }
}
