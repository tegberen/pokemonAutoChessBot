import { AttachmentBuilder, EmbedBuilder, type Guild } from "discord.js";
import { useServerEmojis } from "./emoji";
import { fetchPokemon } from "./pokeapi";
import { pick } from "./random";
import { fetchImage, fetchJson } from "./web";
import { formatWeight } from "./weights";

export async function replyWithShinyCatch(
	interaction: any,
	pokemonIds: readonly number[],
	suffix = "",
) {
	const pokemonId = pick(pokemonIds);
	const pokemon = await fetchPokemon(pokemonId);

	const content = useServerEmojis(
		`Super rare mythical pull. You caught a shiny ${pokemon.name}! It weighs ${formatWeight(pokemon.weight * 1000)}${suffix}`,
		interaction.guild as Guild | null,
	);
	return interaction.editReply(
		pokemon.shinyImage ? { content, files: [pokemon.shinyImage] } : content,
	);
}

export function replyWithTreasure(
	interaction: any,
	imageUrl: string,
	description: string,
) {
	const embed = new EmbedBuilder()
		.setTitle("Wow a rare treasure!!!")
		.setDescription(description)
		.setImage(imageUrl);
	return interaction.editReply({ embeds: [embed] });
}

export async function replyWithPicture(
	interaction: any,
	embed: EmbedBuilder,
	imageUrl: string,
	fileName: string,
	withoutPicture: string | { embeds: EmbedBuilder[] },
) {
	const image = await fetchImage(imageUrl);
	if (!image) return interaction.editReply(withoutPicture);
	embed.setImage(`attachment://${fileName}`);
	return interaction.editReply({
		embeds: [embed],
		files: [new AttachmentBuilder(image, { name: fileName })],
	});
}

export const PHOTO_GROUPS = {
	fish: ["Actinopterygii", "Animalia", "Mollusca"],
	birds: ["Aves"],
	wildlife: [
		"Mammalia",
		"Reptilia",
		"Amphibia",
		"Aves",
		"Insecta",
		"Arachnida",
		"Mollusca",
		"Actinopterygii",
		"Animalia",
	],
};

// iNaturalist's rank level of a class, anything broader is a collage of animals
const BROADEST_RANK_LEVEL = 50;

function words(text = "") {
	return text
		.toLowerCase()
		.replace(/['’]/g, "")
		.split(/[^\p{L}]+/u)
		.filter(Boolean);
}

function namesTheAnimal(name: string | undefined, animal: string) {
	const found = words(name);
	return words(animal).every((word) =>
		found.some(
			(other) =>
				other === word || other === `${word}s` || other === `${word}es`,
		),
	);
}

export async function findAnimalPhoto(
	animal: string,
	groups: readonly string[],
): Promise<string | null> {
	const taxa = await fetchJson<any>(
		`https://api.inaturalist.org/v1/taxa?q=${encodeURIComponent(animal)}&photos=true&per_page=30`,
	).catch(() => null);
	const match = taxa?.results?.find(
		(taxon: any) =>
			taxon.default_photo &&
			taxon.rank_level <= BROADEST_RANK_LEVEL &&
			groups.includes(taxon.iconic_taxon_name) &&
			[taxon.matched_term, taxon.preferred_common_name, taxon.name].some(
				(name) => namesTheAnimal(name, animal),
			),
	);
	return match?.default_photo.medium_url ?? null;
}
