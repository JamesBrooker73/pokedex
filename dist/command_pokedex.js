export async function commandPokedex(state) {
    if (Object.entries(state.caughtPokemon).length === 0) {
        console.log("You've not caught any pokemon yet!");
        return;
    }
    console.log("Your Pokedex:");
    for (const pokemon of Object.values(state.caughtPokemon)) {
        console.log(`- ${pokemon.name}`);
    }
}
