import { SlashCommandBuilder, EmbedBuilder, AttachmentBuilder } from 'discord.js';
import * as https from 'https';
import { flowerList } from '../data/flowers';

module.exports = {
    data: new SlashCommandBuilder()
        .setName('flower')
        .setDescription('me olmec, you sniff flowers'),

    async execute(interaction: any) {
        await interaction.deferReply();

        try {
            const flower = flowerList[Math.floor(Math.random() * flowerList.length)];

            if (!flower.imageUrl) {
                return interaction.editReply(`You sniffed some flowers and found a ${flower.name}.`);
            }

            const imageBuffer = await fetchImageBuffer(flower.imageUrl);
            const attachment = new AttachmentBuilder(imageBuffer, { name: 'flower.jpg' });
            const embed = new EmbedBuilder()
                .setTitle(`You sniffed some flowers and found a ${flower.name}.`)
                .setImage('attachment://flower.jpg');

            return interaction.editReply({ embeds: [embed], files: [attachment] });

        } catch (err) {
            console.error(err);
            return interaction.editReply('error flower img fetch');
        }
    }
};

//////////////////////////////////////////////// HELPER ////////////////////////////////////////////////

function fetchImageBuffer(url: string): Promise<Buffer> {
    return new Promise((resolve, reject) => {
        https.get(url, { headers: { 'User-Agent': 'discord bot - flower command' } }, (res: any) => {
            const chunks: Buffer[] = [];
            res.on('data', (chunk: any) => chunks.push(chunk));
            res.on('end', () => resolve(Buffer.concat(chunks)));
        }).on('error', reject);
    });
}
