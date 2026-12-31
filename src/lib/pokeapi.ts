import { fetchJson } from "./web";

interface PokeApiPokemon {
	name: string;
	weight: number;
	sprites: {
		other: {
			"official-artwork": {
				front_default: string | null;
				front_shiny: string | null;
			};
		};
	};
}

export async function fetchPokemon(id: number) {
	const pokemon = await fetchJson<PokeApiPokemon>(
		`https://pokeapi.co/api/v2/pokemon/${id}`,
	);
	const artwork = pokemon.sprites.other["official-artwork"];
	return {
		name: pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1),
		weight: pokemon.weight / 10,
		image: artwork.front_default,
		shinyImage: artwork.front_shiny,
	};
}
