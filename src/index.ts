import fs from "node:fs";
import path from "node:path";
import {
	Client,
	Collection,
	Events,
	GatewayIntentBits,
	MessageFlags,
} from "discord.js";
import dotenv from "dotenv";
import http from "http";
import Mongoose from "mongoose";
import { cleanupFocusModeSessions } from "./utils/focusCleanup";

dotenv.config();

process.on("unhandledRejection", (error) => {
	console.error("Unhandled rejection:", error);
});

const client = new Client({
	// user input is echoed back by some commands: never ping roles or everyone
	allowedMentions: { parse: ["users"] },
	intents: [
		GatewayIntentBits.Guilds,
		GatewayIntentBits.GuildMessages,
		GatewayIntentBits.GuildMessageReactions,
		GatewayIntentBits.GuildMembers,
	],
}) as ClientWithCommands;

const mongoUri = process.env.MONGODB_URI ?? process.env.MONGO_URI;
if (mongoUri) {
	Mongoose.connect(mongoUri)
		.then(() => console.log("Connected to MongoDB"))
		.catch((err) => console.log("MongoDB not connected:", err.message));
} else {
	console.log("Skip Mongo");
}

interface ClientWithCommands extends Client {
	commands: Collection<string, any>;
}

client.commands = new Collection();
const commandsPath = path.join(__dirname, "commands");

const commandFiles = fs
	.readdirSync(commandsPath)
	.filter((file) => file.endsWith(__dirname.includes("build") ? "js" : ".ts"));

for (const file of commandFiles) {
	const filePath = path.join(commandsPath, file);
	const command = require(filePath);
	client.commands.set(command.data.name, command);
}

client.once(Events.ClientReady, async () => {
	console.log("Ready!");
	await cleanupFocusModeSessions(client);
});

client.on(Events.InteractionCreate, async (interaction) => {
	if (!interaction.isChatInputCommand()) return;

	const command = client.commands.get(interaction.commandName);

	if (!command) return;

	try {
		await command.execute(interaction);
	} catch (error) {
		console.error(error);
		try {
			const reply = {
				content: "There was an error while executing this command!",
				flags: MessageFlags.Ephemeral as const,
			};
			if (interaction.deferred || interaction.replied) {
				await interaction.editReply(reply.content);
			} else {
				await interaction.reply(reply);
			}
		} catch (replyError) {
			console.error("Could not send error reply:", replyError); // log it, don't crash
		}
	}
});

console.log("Logging in...");
client
	.login(process.env.BOT_TOKEN)
	.then(() => console.log("Logged in!"))
	.catch((err) => console.error("Could not log in:", err));

// simple http server?
const PORT = process.env.PORT || 3000;
const server = http.createServer((req, res) => {
	res.writeHead(200, { "Content-Type": "text/plain" });
	res.end("Discord bot works?!");
});

server.listen(PORT, () => {
	console.log(` ... running on port ${PORT}`);
});
