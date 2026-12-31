import type { Guild } from "discord.js";

// custom emoji ids belong to one server, so they are looked up by name
export function useServerEmojis(text: string, guild: Guild | null) {
	return text.replace(/<a?:(\w+):\d+>/g, (_, name) => {
		const emoji = guild?.emojis.cache.find((e) => e.name === name);
		return emoji ? emoji.toString() : "";
	});
}
