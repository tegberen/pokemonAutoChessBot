import { SlashCommandBuilder } from "discord.js";
import { synergies } from "../../data/community";
import { pick, pickTwoDifferent } from "../../lib/random";

export const data = new SlashCommandBuilder()
	.setName("meta")
	.setDescription("What is meta right now?");

export async function execute(interaction) {
	const [randomType1, randomType2] = pickTwoDifferent(synergies);

	const variations = [
		`The current meta is all about ${randomType1}`,
		`${randomType1} is the new meta`,
		`You should force ${randomType1}-${randomType2} in the current meta`,
		`${randomType1} is clearly over the top in the current meta`,
		`Don't listen to the haters, ${randomType1} is the best in the current meta`,
		`Without hesitation, ${randomType1} is the best in the current meta`,
		`${randomType1}-${randomType2} will deliver strong results in this current meta`,
		`${randomType1}-${randomType2} performs exceptionally well in this current meta`,
		`${randomType1}-${randomType2} means victory in this current meta`,
		`${randomType1}-${randomType2} offers remarkably good placements in this current meta`,
		`${randomType1} is overrated`,
		`${randomType1} is underrated`,
		`Can we rework ${randomType1} please`,
	];
	const randomVariation = pick(variations);
	await interaction.reply(randomVariation);
}
