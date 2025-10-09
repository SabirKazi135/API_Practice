async function fetchPokemon(name) {
  try {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    console.log(`Name: `, data.name);
    console.log(`Name: `, data.weight);
    console.log(`Name: `, data.height);
  } catch (error) {
    console.log(`Fetch failed: `, error);
  }
}

fetchPokemon('pikachu');
fetchPokemon('charizard');
fetchPokemon('wrongname');
