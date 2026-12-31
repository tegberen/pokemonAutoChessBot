import { EmbedBuilder, SlashCommandBuilder } from "discord.js";
import { exploreList, explorePokemon } from "../../data/animals";
import {
	findAnimalPhoto,
	replyWithPicture,
	replyWithShinyCatch,
} from "../../lib/catching";
import { pick, randomWeight } from "../../lib/random";
import { getWildlifeWeightRange } from "../../lib/weights/explore";

export const data = new SlashCommandBuilder()
	.setName("explore")
	.setDescription("me olmec, you explore");

export async function execute(interaction: any) {
	await interaction.deferReply();

	try {
		if (Math.random() < 0.005) {
			return await replyWithShinyCatch(
				interaction,
				explorePokemon,
				" <:pog:1416513137536008272>",
			);
		}

		const animal = pick(exploreList);
		const weight = randomWeight(getWildlifeWeightRange(animal), 2);
		const photo = await findAnimalPhoto(animal);
		const fallback = `You explored the wilderness and found a ${animal}, it weighs ${weight}kg`;
		if (!photo) return await interaction.editReply(fallback);

		const embed = new EmbedBuilder()
			.setTitle(`You explored the wilderness and found a ${animal}`)
			.setDescription(`It weighs ${weight}kg`);
		return await replyWithPicture(
			interaction,
			embed,
			photo,
			"animal.jpg",
			fallback,
		);
	} catch (error) {
		console.error(error);
		return interaction.editReply("error animal img fetch");
	}
}
