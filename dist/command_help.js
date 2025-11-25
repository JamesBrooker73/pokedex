export async function commandHelp(state) {
    console.log("Welcome to the Pokedex!");
    console.log("Usage:\n");
    for (const [key, command] of Object.entries(state.commands)) {
        console.log(`${command.name}: ${command.description}`);
    }
    return;
}
