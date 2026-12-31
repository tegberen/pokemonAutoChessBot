import { REST, Routes } from "discord.js";
import { commands } from "./commands";
import { applicationId, botToken, guildIds } from "./config";

async function deploy() {
	const rest = new REST({ version: "10" }).setToken(botToken!);
	const body = commands.map((command) => command.data.toJSON());
	console.log(`Started refreshing ${body.length} application (/) commands.`);

	for (const guildId of guildIds) {
		const data = (await rest.put(
			Routes.applicationGuildCommands(applicationId!, guildId),
			{ body },
		)) as unknown[];
		console.log(
			`Successfully reloaded ${data.length} application (/) commands.`,
		);
	}
}

deploy()
	.catch((error) => console.error(error))
	.finally(() => process.exit(0));
