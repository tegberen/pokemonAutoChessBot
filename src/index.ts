import http from "node:http";
import { Client, Events, GatewayIntentBits, MessageFlags } from "discord.js";
import { commands } from "./commands";
import { botToken, port } from "./config";
import { cleanupFocusModeSessions } from "./discord/focusCleanup";

process.on("unhandledRejection", (error) => {
	console.error("Unhandled rejection:", error);
});

const client = new Client({
	// user input is echoed back by some commands: never ping roles or everyone
	allowedMentions: { parse: ["users"] },
	intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMembers],
});

const commandsByName = new Map(
	commands.map((command) => [command.data.name, command]),
);

client.once(Events.ClientReady, async () => {
	console.log("Ready!");
	await cleanupFocusModeSessions(client);
});

client.on(Events.InteractionCreate, async (interaction) => {
	if (!interaction.isChatInputCommand()) return;

	const command = commandsByName.get(interaction.commandName);
	if (!command) return;

	try {
		await command.execute(interaction);
	} catch (error) {
		console.error(error);
		const content = "There was an error while executing this command!";
		try {
			if (interaction.deferred || interaction.replied) {
				await interaction.editReply(content);
			} else {
				await interaction.reply({ content, flags: MessageFlags.Ephemeral });
			}
		} catch (replyError) {
			console.error("Could not send error reply:", replyError);
		}
	}
});

console.log("Logging in...");
client
	.login(botToken)
	.then(() => console.log("Logged in!"))
	.catch((error) => console.error("Could not log in:", error));

// answers the host's health check
http
	.createServer((_, response) => {
		response.writeHead(200, { "Content-Type": "text/plain" });
		response.end("Discord bot works?!");
	})
	.listen(port, () => console.log(` ... running on port ${port}`));
