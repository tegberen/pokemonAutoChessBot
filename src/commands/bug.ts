import { SlashCommandBuilder } from "discord.js";

export const data = new SlashCommandBuilder()
	.setName("bug")
	.setDescription("Report a bug");

export async function execute(interaction) {
	await interaction.reply({
		files: ["https://i.imgur.com/b1R7cAr.png"],
	});
}
