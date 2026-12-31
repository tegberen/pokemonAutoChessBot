import {
	type ChatInputCommandInteraction,
	SlashCommandBuilder,
} from "discord.js";
import { handleEnd, handleStart, handleStatus } from "./handlers";

export const data = new SlashCommandBuilder()
	.setName("focus")
	.setDescription("Focus commands")
	.addSubcommand((subcommand) =>
		subcommand
			.setName("start")
			.setDescription("Time yourself out from all channels for 90min!"),
	)
	.addSubcommand((subcommand) =>
		subcommand.setName("end").setDescription("End your time-out session early"),
	)
	.addSubcommand((subcommand) =>
		subcommand
			.setName("status")
			.setDescription("Shows remaining minutes of the time-out."),
	);

export async function execute(interaction: ChatInputCommandInteraction) {
	const subcommand = interaction.options.getSubcommand();

	if (subcommand === "status") {
		return handleStatus(interaction);
	}

	if (subcommand === "start") {
		return handleStart(interaction);
	}

	if (subcommand === "end") {
		return handleEnd(interaction);
	}
}
