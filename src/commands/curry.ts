import { SlashCommandBuilder } from "discord.js";

export const data = new SlashCommandBuilder()
	.setName("curry")
	.setDescription("me olmec, you curry");

const quotes = [
	"i think this comes from the AP/AD dichotomy of other games like LoL/TFT, people can't comprehend that there can be more than two categories",
];

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

export async function execute(interaction) {
	const randomQuote = pick(quotes);
	await interaction.reply(randomQuote);
}
