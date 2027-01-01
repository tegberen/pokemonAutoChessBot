import { EmbedBuilder, SlashCommandBuilder } from "discord.js";
import {
	birdList,
	birdPokemon,
	SUPERMAN_IMAGE,
	SUPERMAN_QUOTES,
	SUPERMAN_RATE,
} from "../../data/animals";
import {
	findAnimalPhoto,
	PHOTO_GROUPS,
	replyWithPicture,
	replyWithShinyCatch,
} from "../../lib/catching";
import { pick, randomInt } from "../../lib/random";
import { birdWeightRange, formatWeight } from "../../lib/weights";

export const data = new SlashCommandBuilder()
	.setName("birdwatch")
	.setDescription("me olmec, you birdwatch");

export async function execute(interaction: any) {
	await interaction.deferReply();

	try {
		if (Math.random() < SUPERMAN_RATE) {
			return await interaction.editReply({
				content: pick(SUPERMAN_QUOTES),
				files: [SUPERMAN_IMAGE],
			});
		}

		if (Math.random() < 0.005) {
			return await replyWithShinyCatch(interaction, birdPokemon);
		}

		const animal = pick(birdList);
		const range = birdWeightRange(animal);
		const weight = formatWeight(randomInt(range.min, range.max));
		const photo = await findAnimalPhoto(animal, PHOTO_GROUPS.birds);
		const fallback = `You went birdwatching and saw a ${animal}, it weighs ${weight}`;
		if (!photo) return await interaction.editReply(fallback);

		const embed = new EmbedBuilder()
			.setTitle(`You went birdwatching and saw a ${animal}`)
			.setDescription(`It weighs ${weight}`);
		return await replyWithPicture(
			interaction,
			embed,
			photo,
			"bird.jpg",
			fallback,
		);
	} catch (error) {
		console.error(error);
		return interaction.editReply("error bird img fetch");
	}
}
