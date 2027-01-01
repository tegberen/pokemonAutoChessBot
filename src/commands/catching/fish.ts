import { EmbedBuilder, SlashCommandBuilder } from "discord.js";
import {
	DLC_CATCH_RATE,
	dlcFishList,
	fishList,
	fishPokemon,
	fishTreasures,
	TREASURE_RATE,
} from "../../data/animals";
import {
	findAnimalPhoto,
	PHOTO_GROUPS,
	replyWithPicture,
	replyWithShinyCatch,
	replyWithTreasure,
} from "../../lib/catching";
import { pick, randomInt } from "../../lib/random";
import { fishWeightRange, formatWeight } from "../../lib/weights";

export const data = new SlashCommandBuilder()
	.setName("fish")
	.setDescription("me olmec, you fish");

export async function execute(interaction: any) {
	await interaction.deferReply();

	try {
		if (Math.random() < 0.05) {
			return await replyWithShinyCatch(interaction, fishPokemon);
		}

		if (Math.random() < TREASURE_RATE) {
			const treasure = pick(fishTreasures);
			return await replyWithTreasure(
				interaction,
				treasure.imageUrl,
				`You reeled in **${treasure.name}**, it is worth $${randomInt(1, 1000000)}!`,
			);
		}

		const animal = pick(
			Math.random() < DLC_CATCH_RATE ? dlcFishList : fishList,
		);
		const range = fishWeightRange(animal);
		const weight = formatWeight(randomInt(range.min, range.max));
		const photo = await findAnimalPhoto(animal, PHOTO_GROUPS.fish);
		const fallback = `You legally and ethically caught a ${animal}, it weighs ${weight}`;
		if (!photo) return await interaction.editReply(fallback);

		const embed = new EmbedBuilder()
			.setTitle(`You legally and ethically caught a ${animal}`)
			.setDescription(`It weighs ${weight}`);
		return await replyWithPicture(
			interaction,
			embed,
			photo,
			"fish.jpg",
			fallback,
		);
	} catch (error) {
		console.error(error);
		return interaction.editReply("error fish img fetch");
	}
}
