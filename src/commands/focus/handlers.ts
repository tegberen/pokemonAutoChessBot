import {
	type CommandInteraction,
	type GuildMember,
	MessageFlags,
} from "discord.js";
import { fetchPokemon } from "../../lib/pokeapi";

const FOCUS_ROLE_NAME = "Focus Mode";
const FOCUS_MINUTES = 90;
const FOCUS_MS = FOCUS_MINUTES * 60 * 1000;

const activeFocusSessions = new Map<
	string,
	{ timeout: NodeJS.Timeout; startTime: number }
>();

export async function handleStatus(interaction: CommandInteraction) {
	const userId = interaction.user.id;
	const guildId = interaction.guild?.id;
	const sessionKey = `${guildId}-${userId}`;

	const session = activeFocusSessions.get(sessionKey);

	if (!session) {
		return interaction.reply({
			content: "No active block.",
			flags: MessageFlags.Ephemeral,
		});
	}

	const elapsed = Date.now() - session.startTime;
	const remaining = FOCUS_MS - elapsed;
	const minutesLeft = Math.ceil(remaining / 60000);

	return interaction.reply({
		content: `Time-out active. ${minutesLeft} minutes remaining.`,
		flags: MessageFlags.Ephemeral,
	});
}

export async function handleStart(interaction: CommandInteraction) {
	if (!interaction.guild || !interaction.member) {
		return interaction.reply({
			content: "This command can only be used in a server.",
			flags: MessageFlags.Ephemeral,
		});
	}

	const member = interaction.member as GuildMember;
	const userId = interaction.user.id;
	const guildId = interaction.guild.id;
	const sessionKey = `${guildId}-${userId}`;

	if (activeFocusSessions.has(sessionKey)) {
		return interaction.reply({
			content: "You already have an active block.",
			flags: MessageFlags.Ephemeral,
		});
	}

	const timeoutRole = interaction.guild.roles.cache.find(
		(role) => role.name === FOCUS_ROLE_NAME,
	);

	if (!timeoutRole) {
		return interaction.reply({
			content: "The Focus Mode role is not set up. Contact an administrator.",
			flags: MessageFlags.Ephemeral,
		});
	}

	try {
		await member.roles.add(timeoutRole);

		await interaction.reply({
			content:
				"Block activated for 90 minutes. You cannot interact on the server.",
		});

		const channel = interaction.channel?.isSendable()
			? interaction.channel
			: null;

		const timeout = setTimeout(async () => {
			try {
				await member.roles.remove(timeoutRole);

				const randomPokemonId = Math.floor(Math.random() * 1025) + 1;
				const isShiny = Math.random() < 1 / 10;

				let sightingMessage = `<@${userId}> You can interact on the server again!\n`;

				try {
					const pokemon = await fetchPokemon(randomPokemonId);

					if (isShiny) {
						const imageUrl = pokemon.shinyImage;

						sightingMessage += `Oh! You sighted a shiny ${pokemon.name}! Weight: ${pokemon.weight}kg`;

						await channel?.send({
							content: sightingMessage,
							files: imageUrl ? [imageUrl] : [],
						});
					} else {
						const imageUrl = pokemon.image;

						sightingMessage += `Oh! You sighted a ${pokemon.name}. Well done Trainer! Weight: ${pokemon.weight}kg`;

						await channel?.send({
							content: sightingMessage,
							files: imageUrl ? [imageUrl] : [],
						});
					}
				} catch (pokeError) {
					console.error("Failed to fetch Pokémon data:", pokeError);
					sightingMessage += "Oh! You sighted a Pokémon...but it got away!";

					await channel?.send({
						content: sightingMessage,
					});
				}

				activeFocusSessions.delete(sessionKey);
			} catch (error) {
				console.error("Error completing focus session:", error);

				try {
					await member.roles.remove(timeoutRole);
				} catch (roleError) {
					console.error("Error removing focus role:", roleError);
				}

				activeFocusSessions.delete(sessionKey);
			}
		}, FOCUS_MS);

		activeFocusSessions.set(sessionKey, {
			timeout,
			startTime: Date.now(),
		});
	} catch (error) {
		console.error("Error starting focus session:", error);
		return interaction.reply({
			content: "Failed to start block.",
			flags: MessageFlags.Ephemeral,
		});
	}
}

export async function handleEnd(interaction: CommandInteraction) {
	if (!interaction.guild || !interaction.member) {
		return interaction.reply({
			content: "This command can only be used in a server.",
			flags: MessageFlags.Ephemeral,
		});
	}

	const member = interaction.member as GuildMember;
	const userId = interaction.user.id;
	const guildId = interaction.guild.id;
	const sessionKey = `${guildId}-${userId}`;

	const session = activeFocusSessions.get(sessionKey);

	if (!session) {
		return interaction.reply({
			content: "No active block to end.",
			flags: MessageFlags.Ephemeral,
		});
	}

	const timeoutRole = interaction.guild.roles.cache.find(
		(role) => role.name === FOCUS_ROLE_NAME,
	);

	if (!timeoutRole) {
		return interaction.reply({
			content: "The Focus Mode role is not set up. Contact an administrator.",
			flags: MessageFlags.Ephemeral,
		});
	}

	try {
		clearTimeout(session.timeout);
		await member.roles.remove(timeoutRole);

		// Calculate actual time focused
		const elapsed = Date.now() - session.startTime;
		const minutesFocused = Math.floor(elapsed / 60000);

		activeFocusSessions.delete(sessionKey);

		return interaction.reply({
			content: `Block ended. You timed yourself out for ${minutesFocused} minutes.`,
		});
	} catch (error) {
		console.error("Error ending focus session:", error);
		return interaction.reply({
			content: "Failed to end focus session.",
			flags: MessageFlags.Ephemeral,
		});
	}
}
