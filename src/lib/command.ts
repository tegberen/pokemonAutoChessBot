import { SlashCommandBuilder } from "discord.js";

export interface Command {
	data: { name: string; toJSON(): unknown };
	execute(interaction: any): Promise<unknown>;
}

export function replyCommand(
	name: string,
	description: string,
	reply: () => any,
): Command {
	return {
		data: new SlashCommandBuilder().setName(name).setDescription(description),
		execute: (interaction) => interaction.reply(reply()),
	};
}
