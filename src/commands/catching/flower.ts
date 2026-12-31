import { EmbedBuilder, SlashCommandBuilder } from "discord.js";
import { flowerList } from "../../data/flowers";
import { replyWithPicture } from "../../lib/catching";
import { pick } from "../../lib/random";

export const data = new SlashCommandBuilder()
	.setName("flower")
	.setDescription("me olmec, you sniff flowers");

export async function execute(interaction: any) {
	await interaction.deferReply();

	try {
		const flower = pick(flowerList);
		const found = `You sniffed some flowers and found a ${flower.name}.`;
		if (!flower.imageUrl) return await interaction.editReply(found);

		const embed = new EmbedBuilder().setTitle(found);
		return await replyWithPicture(
			interaction,
			embed,
			flower.imageUrl,
			"flower.jpg",
			found,
		);
	} catch (error) {
		console.error(error);
		return interaction.editReply("error flower img fetch");
	}
}
