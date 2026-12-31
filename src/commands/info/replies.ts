import { replyCommand } from "../../lib/command";

export const commands = [
	replyCommand("bug", "Report a bug", () => ({
		files: ["https://i.imgur.com/b1R7cAr.png"],
	})),
	replyCommand(
		"elo",
		"About elo complains",
		() =>
			"Arpad ELO wrote a very simple function: 1/(1+Math.pow(10,((b-a)/400))) to rate player a & b. Theres no 'i don't gain enough' or 'i loose too much' bug. Its just the DEFINITION of a simple math function. But you are lucky, in pokemon auto chess, you don't loose elo if you finish in the top 4.",
	),
	replyCommand(
		"mobile",
		"About mobile release",
		() => "There will never be a mobile release. Never.",
	),
	replyCommand(
		"nintendo",
		"About The Pokemon Company Copyrights",
		() =>
			"All rights to the Pokemon Company. Pokemon Auto Chess can stop at any time, whenever The Pokemon Company wants. Play it while you can.",
	),
	replyCommand(
		"proposition",
		"Proposition guidelines",
		() => `To get your favorite pokemon in the game, your proposal must contain all of the following elements (will be deleted otherwise):
    - Sprite links for every form/evolution (you can check availability at https://sprites.pmdcollab.org/). If sprites are not available, proposition will be deleted.
    - For every form/evolution, write the name of the animation you want for Attack/Ability/Emote. Missing animations proposition will be deleted.
    - Every pokemon statistics for every form/evolution: Additional pool ?, Types, Rarity, Heath, Attack, Defense Special, Defense, Attack range, PP. Missing statistic proposition will be deleted.
    - Take a look at what are the statistic of similar pokemons. Non sense statistic will be deleted.
    - Precise description of the ability, including every evolution damage, evolution scaling, and every other possible effects. Incomplete ability will be delted.
    - Be creative with your ability idea. Low effort idea will be deleted.
    - If your pokemon has a passive, write the most precise description of it.
    - Bonus if you can find attack particles sprites. (https://github.com/PMDCollab/RawAsset/tree/master/Particle, https://www.spriters-resource.com/ds_dsi/pokemonmysterydungeonexplorersofsky/sheet/85692/)
    `,
	),
	replyCommand(
		"tipee",
		"About donations and tipee",
		() =>
			"Are you experiencing technical problems playing pokemon auto chess? Before you get too excited, take a few seconds to ask yourself how such a game works. Pokemon Auto Chess servers may not be the most stable or the most efficient. Why can't they be? Because hosting a game with over 10,000 daily users costs money (all server costs are public https://discord.com/channels/737230355039387749/1268146688313266288). How is this financed ? With donations. You can support the project on https://en.tipeee.com/keldaan/. Pokemon Auto Chess is and will remain a non profit game. Every dollar of this tipee is used for server/database hosting.",
	),
	replyCommand(
		"trailer",
		"Game Trailer. Share it with everyone !",
		() => "https://youtu.be/3LJbX2v6ba8",
	),
	replyCommand(
		"tutorial",
		"Various tutorial links",
		() => `Here a collection of different tutorial that might be usefull:
    - How to make a lobby : https://youtu.be/Uq-r48kV0t0
    - Whats Pokemon Auto Chess (old version): https://www.youtube.com/watch?v=u39w9kZcbPg
    `,
	),
	replyCommand(
		"wannabedev",
		"About coding suggestions",
		() =>
			`You are not authorized to write random code keyword telling me 'you should do something like that'. Don't tell me how to code my game. If you want to help, everything is open source and pull requests are welcome (https://github.com/keldaanInteractive/pokemonAutoChess).`,
	),
];
