const API_BASE_URL = "https://pokeapi.co/api/v2";

export const fetchPokemonList = async ({ page = 0 }) => {
  const limit = 6;
  const offset = page * limit;

  const response = await fetch(
    `${API_BASE_URL}/pokemon?limit=${limit}&offset=${offset}`
  );
  if (!response.ok) {
    throw new Error("Failed to fetch Pokemon list");
  }

  const data = await response.json();

  const pokemonDetails = await Promise.all(
    data.results.map(async (pokemon) => {
      const detailResponse = await fetch(pokemon.url);
      if (!detailResponse.ok) {
        throw new Error(`Failed to fetch details for ${pokemon.name}`);
      }
      return detailResponse.json();
    })
  );

  return {
    pokemon: pokemonDetails,
    nextPage: data.next ? page + 1 : undefined,
    hasNextPage: !!data.next,
  };
};

export const fetchPokemonById = async (id) => {
  const response = await fetch(`${API_BASE_URL}/pokemon/${id}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch Pokemon with ID: ${id}`);
  }
  return response.json();
};
