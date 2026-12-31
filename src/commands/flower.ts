import {
	AttachmentBuilder,
	EmbedBuilder,
	SlashCommandBuilder,
} from "discord.js";
import { flowerList } from "../data/flowers";
import { fetchImage } from "../utils/web";

export const data = new SlashCommandBuilder()
	.setName("flower")
	.setDescription("me olmec, you sniff flowers");

export async function execute(interaction: any) {
	await interaction.deferReply();

	try {
		const flower = flowerList[Math.floor(Math.random() * flowerList.length)];

		if (!flower.imageUrl) {
			return interaction.editReply(
				`You sniffed some flowers and found a ${flower.name}.`,
			);
		}

		const imageBuffer = await fetchImage(flower.imageUrl);
		if (!imageBuffer)
			return interaction.editReply(
				`You sniffed some flowers and found a ${flower.name}.`,
			);
		const attachment = new AttachmentBuilder(imageBuffer, {
			name: "flower.jpg",
		});
		const embed = new EmbedBuilder()
			.setTitle(`You sniffed some flowers and found a ${flower.name}.`)
			.setImage("attachment://flower.jpg");

		return interaction.editReply({ embeds: [embed], files: [attachment] });
	} catch (err) {
		console.error(err);
		return interaction.editReply("error flower img fetch");
	}
}

//////////////////////////////////////////////// HELPER ////////////////////////////////////////////////
