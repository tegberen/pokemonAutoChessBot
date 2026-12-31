import { SlashCommandBuilder } from "discord.js";
import {
	digTreasures,
	dinoList,
	fossilPokemon,
	TREASURE_RATE,
} from "../../data/animals";
import { replyWithShinyCatch, replyWithTreasure } from "../../lib/catching";
import { pick, randomInt } from "../../lib/random";

const DIG_PHRASES = [
	`You hit something hard...`,
	`The earth trembles. Something ancient stirs.`,
	`Your shovel flies out of your hands.`,
	`You dig for hours. Your back hurts.`,
	`The ground cracks open.`,
	`You find bones. Big ones.`,
	`Something down there is looking back at you.`,
	`You unearth something that should have stayed buried.`,
];

export const data = new SlashCommandBuilder()
	.setName("dig")
	.setDescription("me olmec, you dig");

export async function execute(interaction: any) {
	await interaction.deferReply();

	try {
		if (Math.random() < 0.005) {
			return await replyWithShinyCatch(interaction, fossilPokemon);
		}

		const dino = pick(dinoList);
		const weight = randomInt(50000, 100000);
		if (Math.random() < TREASURE_RATE) {
			const treasure = pick(digTreasures);
			return await replyWithTreasure(
				interaction,
				treasure.imageUrl,
				`You unearthed **${treasure.name}**, it is valued at $${randomInt(1, 100000)}!`,
			);
		}

		return await interaction.editReply(
			`${pick(DIG_PHRASES)}\n\nYou unearthed a fossil and revived it into a **${dino}**! It weighs ${weight}kg`,
		);
	} catch (error) {
		console.error(error);
		return interaction.editReply("error no fossil");
	}
}
