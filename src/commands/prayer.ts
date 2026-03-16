import { SlashCommandBuilder } from 'discord.js';

export const data = new SlashCommandBuilder()
  .setName('prayer')
  .setDescription('me olmec, you curse ritual');

export async function execute(interaction: any) {
  await interaction.reply({
    content: `Our Curry, who art in France,\n
hallowed be thy username,\n
thy patch notes come,\n
thy will be broken,\n
on PAC as it is in JAC.\n
Give us this day our daily idea threads.\n
And forgive us our meta spammers,\n
as we forgive those\n
who ghost 8 against us.\n
And lead us not into rage queuing,\n
but deliver us from togeghost.\n
For thine is the creator of Pokémon autochess,\n
and the balancer, and the developer,\n
for ever and ever.\n
Amen`,
  });
}
