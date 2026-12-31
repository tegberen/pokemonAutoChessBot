import { EmbedBuilder, SlashCommandBuilder } from "discord.js";
import {
	catBreeds,
	cattleBreeds,
	chickenBreeds,
	dogBreeds,
	donkeyBreeds,
	duckBreeds,
	fieldPokemon,
	goatBreeds,
	horseBreeds,
	pigBreeds,
	rabbitBreeds,
	sheepBreeds,
	turkeyBreeds,
	waterBuffaloBreeds,
} from "../../data/pets";
import { replyWithPicture, replyWithShinyCatch } from "../../lib/catching";
import { pick, randomInt } from "../../lib/random";
import { fetchJson } from "../../lib/web";
import { getPetWeightRange } from "../../lib/weights/pet";

const WIKIPEDIA_API = "https://en.wikipedia.org/w/api.php?action=query";

const allPetLists = [
	...catBreeds,
	...dogBreeds,
	...sheepBreeds,
	...cattleBreeds,
	...donkeyBreeds,
	...goatBreeds,
	...pigBreeds,
	...turkeyBreeds,
	...chickenBreeds,
	...duckBreeds,
	...horseBreeds,
	...rabbitBreeds,
	...waterBuffaloBreeds,
];

export const data = new SlashCommandBuilder()
	.setName("pet")
	.setDescription("me olmec, you pet");

export async function execute(interaction: any) {
	await interaction.deferReply();

	try {
		if (Math.random() < 0.005) {
			return await replyWithShinyCatch(
				interaction,
				fieldPokemon,
				" <:pog:1416513137536008272>",
			);
		}

		const pet = pick(allPetLists);
		// one request: the search result comes back with its picture
		const search = await fetchJson<any>(
			`${WIKIPEDIA_API}&generator=search&gsrsearch=${encodeURIComponent(pet)}&gsrlimit=1&prop=pageimages&piprop=original|thumbnail&pithumbsize=800&format=json`,
		);
		const page: any = Object.values(search.query?.pages ?? {})[0];
		if (!page) {
			return await interaction.editReply(
				`You caught a ${pet}, but it got away!`,
			);
		}

		const range = getPetWeightRange(pet);
		const weight = randomInt(range.min, range.max);
		const photo = page.thumbnail?.source || page.original?.source;
		if (!photo) {
			return await interaction.editReply("You only traveled ... fair enough");
		}

		const embed = new EmbedBuilder()
			.setTitle(`You traveled the world and pet a ${formatPetName(pet)}`)
			.setDescription(`It looks like it weighs ${weight}kg`);
		return await replyWithPicture(interaction, embed, photo, "pet.jpg", {
			embeds: [embed],
		});
	} catch (error) {
		console.error(error);
		return interaction.editReply("error pet");
	}
}

function formatPetName(pet: string) {
	// Replace underscores and # with spaces
	const cleanPet = pet.replace(/[_#]/g, " ").trim();

	// Capitalize first letter of each word
	return cleanPet
		.split(" ")
		.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
		.join(" ");
}
