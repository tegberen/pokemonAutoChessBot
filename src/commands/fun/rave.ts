import { MessageFlags, SlashCommandBuilder } from "discord.js";
import { raveChannelId } from "../../config";

export const data = new SlashCommandBuilder()
	.setName("rave")
	.setDescription("i said ooooooo ooo ooo");

export async function execute(interaction: any) {
	const allowedChannelId = raveChannelId();

	if (allowedChannelId && interaction.channelId !== allowedChannelId) {
		await interaction.reply({
			content: "lets /rave in the club and not here!",
			flags: MessageFlags.Ephemeral,
		});
		return;
	}

	await interaction.reply({
		content:
			"https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExbWNxcXB5MW50MjN5MGhiY2sxNXl0N2p3ejFhYnQ3M3BlM2hhcHRsciZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/m7URgFktt1JjDPjGKy/giphy.gif",
	});
}
