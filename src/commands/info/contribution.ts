import { EmbedBuilder, SlashCommandBuilder } from "discord.js";
import { gql, request } from "graphql-request";
import { fetchJson } from "../../lib/web";

interface Monster {
	id: number;
	name: string;
	forms: {
		fullName: string;
		fullPath: string;
		sprites: { phase: string };
	}[];
}

export const data = new SlashCommandBuilder()
	.setName("contribution")
	.setDescription("Contribute to PMD Collab");

const CACHE_MS = 60 * 60 * 1000;
let cached: { at: number; names: Promise<string[]> } | undefined;

// both sources are large and change slowly, so one answer serves an hour
function missingSpriteNames() {
	if (!cached || Date.now() - cached.at > CACHE_MS) {
		const names = fetchMissingSpriteNames();
		cached = { at: Date.now(), names };
		names.catch(() => {
			cached = undefined;
		});
	}
	return cached.names;
}

async function fetchMissingSpriteNames() {
	const pkmIndex = await fetchJson<Record<string, string>>(
		"https://pokemon-auto-chess.com/pokemons-index",
	);
	const pokemons = Object.values(pkmIndex).map((index) => ({
		id: parseInt(index.slice(0, 4)),
		normal: getPath(index.replace("-", "/"), false),
		shiny: getPath(index.replace("-", "/"), true),
	}));

	const { monster: monsters } = await request<{ monster: Monster[] }>(
		"https://spriteserver.pmdcollab.org/graphql",
		gql`
			{
				monster(filter: [${pokemons.map((pkm) => pkm.id)}]) {
					id
					name
					forms {
						fullName
						fullPath
						sprites {
							phase
						}
					}
				}
			}
		`,
	);
	const monstersById = new Map(monsters.map((m) => [m.id, m]));

	return pokemons.flatMap((pkm) => {
		const monster = monstersById.get(pkm.id);
		if (!monster) return [];
		return [pkm.normal, pkm.shiny].flatMap((path) => {
			const form = monster.forms.find((f) => f.fullPath === path);
			if (form?.sprites.phase !== "INCOMPLETE") return [];
			return monster.name !== form.fullName
				? `${monster.name} ${form.fullName}`
				: monster.name;
		});
	});
}

export async function execute(interaction: any) {
	await interaction.deferReply();
	try {
		const missingSprites = await missingSpriteNames();

		const exampleEmbed = new EmbedBuilder()
			.setColor(0x0099ff)
			.setTitle("Contribute to the spriting Community")
			.setURL("https://sprites.pmdcollab.org/")
			.setAuthor({
				name: "Pokemon Auto Chess",
				iconURL: "https://pokemon-auto-chess.com/assets/ui/colyseus-icon.png",
				url: "https://discord.js.org",
			})
			.setDescription(
				`Did you know ? You can easily contribute to the sprites you see in pokemon auto chess. Every sprites in PAC is based on a collaborative project called [PMD Collab](https://sprites.pmdcollab.org). This could be the start of your career as a pixel artist !
          
          _Hint: The easiest way to start is to try and make a shiny sprite from existing sprites_

        **How to submit your shiny sprite**
- Download the [recolor sprites](https://sprites.pmdcollab.org/#/0004?form=0) for the Pokemon you want to submit.
- Do your modification to the picture (usually mainly change the color palette)
- Submit the file to https://discord.com/channels/710190644152369162/764610870357131265

**List of missing sprites in Pokemon Auto Chess**

        `
					.concat(
						missingSprites.map((name) => name.replace("_", " ")).join("\n"),
					)
					.slice(0, 4096),
			)
			.setThumbnail(
				"https://pokemon-auto-chess.com/assets/ui/colyseus-icon.png",
			)
			.setTimestamp()
			.setFooter({
				text: "Pokemon Auto Chess",
			});

		await interaction.editReply({ embeds: [exampleEmbed] });
	} catch (error) {
		console.log(error);
		await interaction.editReply("Server error");
	}
}

function getPath(index: string, shiny: boolean) {
	let pokemonPath = "";

	pokemonPath += index;

	if (shiny) {
		const shinyPad = index.length == 4 ? `/0000/0001` : `/0001`;
		pokemonPath += shinyPad;
	}
	return pokemonPath;
}
