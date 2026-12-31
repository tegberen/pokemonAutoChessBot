import { SlashCommandBuilder } from "discord.js";

export const data = new SlashCommandBuilder()
	.setName("nintendo")
	.setDescription("About The Pokemon Company Copyrights");

export async function execute(interaction) {
	await interaction.reply(
		"All rights to the Pokemon Company. Pokemon Auto Chess can stop at any time, whenever The Pokemon Company wants. Play it while you can.",
	);
}
