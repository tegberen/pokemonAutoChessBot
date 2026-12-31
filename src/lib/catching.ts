import { AttachmentBuilder, EmbedBuilder, type Guild } from "discord.js";
import { useServerEmojis } from "./emoji";
import { fetchPokemon } from "./pokeapi";
import { pick, randomInt } from "./random";
import { fetchImage, fetchJson } from "./web";

export async function replyWithShinyCatch(
	interaction: any,
	pokemonIds: readonly number[],
	suffix = "",
) {
	const pokemonId = pick(pokemonIds);
	const weight = randomInt(1, 1000);
	const pokemon = await fetchPokemon(pokemonId);

	const content = useServerEmojis(
		`Super rare mythical pull. You caught a shiny ${pokemon.name}! It weighs ${weight}kg${suffix}`,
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

export async function findAnimalPhoto(animal: string): Promise<string | null> {
	const taxa = await fetchJson<any>(
		`https://api.inaturalist.org/v1/taxa?q=${encodeURIComponent(animal)}&photos=true&per_page=1`,
	).catch(() => null);
	return taxa?.results?.[0]?.default_photo?.medium_url ?? null;
}
