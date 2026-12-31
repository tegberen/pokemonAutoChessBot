import { SlashCommandBuilder } from "discord.js";

export const data = new SlashCommandBuilder()
	.setName("trailer")
	.setDescription("Game Trailer. Share it with everyone !");

export async function execute(interaction) {
	await interaction.reply("https://youtu.be/3LJbX2v6ba8");
}
