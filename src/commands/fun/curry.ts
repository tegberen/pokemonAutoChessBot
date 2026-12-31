import { SlashCommandBuilder } from "discord.js";
import { pick } from "../../lib/random";

export const data = new SlashCommandBuilder()
	.setName("curry")
	.setDescription("me olmec, you curry");

const quotes = [
	"i think this comes from the AP/AD dichotomy of other games like LoL/TFT, people can't comprehend that there can be more than two categories",
];

export async function execute(interaction) {
	const randomQuote = pick(quotes);
	await interaction.reply(randomQuote);
}
