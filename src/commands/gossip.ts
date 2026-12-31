import { SlashCommandBuilder } from "discord.js";
import { useServerEmojis } from "../utils/emoji";

export const data = new SlashCommandBuilder()
	.setName("gossip")
	.setDescription("so true")
	.addStringOption((option) =>
		option
			.setName("name")
			.setDescription("Gossip about a specific person")
			.setRequired(false),
	);

const names = [
	"torterrable",
	"sandshrew",
	"agentavocado",
	"eeli",
	"moth mad",
	"john rei",
	"cinn",
	"evolto",
	"bigweff",
	"bugsnax",
	"kaploop",
	"nexomaki",
	"seija",
	"thomas wang",
	"fake",
	"goose",
	"spielearmy",
	"vimby",
	"maz",
	"birp",
	"alakadabra",
	"salamander",
	"brother david",
	"exeatop",
	"5g_arty",
	"eelmaz torcado smithbald papelson cinnang weffberg",
	"waterelle",
	"birdlives",
	"spanishcrow",
	"katbor",
	"esna",
	"kingz",
	"strongdonk",
	"vinper",
	"slowplaying",
	"sir smithy",
	"hippo",
	"improvise",
];

const synergies = [
	"normal",
	"grass",
	"fire",
	"water",
	"electric",
	"fighting",
	"psychic",
	"dark",
	"steel",
	"ground",
	"poison",
	"dragon",
	"field",
	"monster",
	"human",
	"aquatic",
	"bug",
	"flying",
	"flora",
	"rock",
	"ghost",
	"fairy",
	"ice",
	"fossil",
	"sound",
	"artificial",
	"light",
	"wild",
	"baby",
	"amorphous",
];

const items = [
	"Reapers Cloth",
	"Ability Shield",
	"Nomicon",
	"Powerlens",
	"Heavy Duty Boots",
	"Souldew",
	"Stones",
	"X-Ray",
	"Razor Fang",
	"Gracidae",
	"Punching Gloves",
	"Loaded Dice",
	"Muscle Band",
	"Blue Orb",
	"Smokeball",
	"Razor Claw",
	"Widelens",
	"Fluffy Tail *cough* Goggles",
	"Scope Lens",
	"Max Revive",
	"Sticky Barb",
	"Star Dust",
	"Flame Orb",
	"Deep Sea Tooth",
	"Green Orb",
	"Pokedoll",
	"Rocky Helmet",
	"AV",
	"Shiny Charm",
	"Shell Bell",
	"Protective Pads",
	"King's Rock",
	"Aqua Egg",
];

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

const pickTwo = (arr) => {
	const first = pick(arr);
	let second = pick(arr);
	while (second === first) {
		second = pick(arr);
	}
	return [first, second];
};

export async function execute(interaction) {
	const nameOption = interaction.options.getString("name");
	const randomName = nameOption ? nameOption : pick(names);
	const [randomSynergy1, randomSynergy2] = pickTwo(synergies);
	const [randomItem1, randomItem2] = pickTwo(items);

	const variations = [
		`Go listen to:  https://www.youtube.com/watch?v=3LY2g4skDQM&list=RD3LY2g4skDQM&start_radio=1 NOW <:sandshrew4prez:1449853290207645716>`,
		`${randomName} should go live`,
		`Unfortunately ${randomName} got widegrabbed`,
		`You should ask ${randomName} to stop elo sitting`,
		`${randomName} should play more ${randomSynergy1}`,
		`Listen to the haters, ${randomName} will go 9th`,
		`Without hesitation, ${randomName} is the best reroller in the current meta`,
		`${randomName} should drink more water`,
		`${randomName}'s board has the juice.`,
		`${randomName} is cooking`,
		`We support ${randomName} <:cyndaheart:1416512341213843518> `,
		`Pharaos curse: Red Gary for ${randomName}`,
		`${randomName} should make more Wonderbox`,
		`${randomName} should psycholevel to 5 at stage 6`,
		`${randomName} should write a guide`,
		`${randomName} should join afk lobbies`,
		`${randomName} should stop rolling`,
		`${randomName} has no angle`,
		`${randomName} is just awesome`,
		`${randomName} bribed curry`,
		`${randomName} bribed keldaan`,
		`${randomName} is fucking broke`,
		`${randomName} played too much and needs a break`,
		`Hold the phone, ${randomName}.`,
		`${randomName} should build more ${randomItem1}`,
		`${randomName} let the dogs out ... `,
		`Go watch some Scooby Doo ${randomName}`,
		`We saw that ${randomName} ... `,
		`${randomName} tell them, go tell them the truth`,
		`Check out last game from ${randomName}. holey`,
		`${randomName}, do you even build ${randomItem1}`,
		`I miss ${randomName}`,
		`You are my goat, ${randomName} <3`,
		`Swadloon was a 🍃🐛 15 golds Ultra unit with 280 ❤️20 🛡️, 12 SPDEF, 22 ✊, 54 🦵 with a 1-range ability costing 100 🌊 to unleash 60 TRUE damage, 60 SPECIAL Damage, 60 PHYSICAL Damage, totaling 180 Damage before defense calculation, with some Ability Power, swadloon can one shot a highly defensive unit like a 3-stack Groudon. Combined with the absurd item Shiny Charm ✨and some defensive items, Swadloon effectively survive for half of the battle duration it is field in.`,
		`${randomName} knows the sauce`,
		`${randomName} should rethink their ${randomSynergy1} gameplay`,
		`Why are you not dancing ${randomName}?`,
		`${randomName} ..., we need a bigger boat.`,
		`${randomName} stop stealing ${randomSynergy1} portals`,
		`thanks for being you ${randomName} <3`,
		`don't hide, we can see you ${randomName}`,
		`${randomName} for president`,
		`No one does it like ${randomName}`,
		`${randomName} stop eating all the cookies ......`,
		`Not bad ${randomName}, not bad.`,
		`${randomName} should pair ${randomItem1} with ${randomItem2}`,
		`${randomName} should not pair ${randomItem1} with ${randomItem2}`,
		`${randomName} thinks ${randomSynergy1} beats ${randomSynergy2}`,
		`${randomName} should try ${randomSynergy1}-${randomSynergy2} boards.`,
		`When in doubt, listen to ${randomName}, and play ${randomSynergy1} or ${randomSynergy2}`,
		`${randomName} stop one tricking ${randomSynergy1} and play ${randomSynergy2} instead.`,
		`${randomName} your last ${randomSynergy1} game was not da wae. This would not happen with ${randomSynergy2} and you know that.`,
		`We believe in ${randomSynergy1} in this household, right ${randomName}?`,
		`Stop thinking about ${randomSynergy1}, ${randomName}`,
		`Go do some Push-ups ${randomName}!`,
		`No one plays ${randomSynergy1}-${randomSynergy2}, like ${randomName} <:Cinnema:1439722789178179705>`,
		`What was that ${randomName}?? <:OlmecBlush:1441967621544087624>`,
		`Shut up ${randomName}, I love you.`,
		`Calm down ${randomName}, it's just a luck based online browser game.`,
		`${randomName}, you should take pocket monster automatic chess more serious.`,
		`${randomName} is our hero <:Prayge:1428682058896511049>`,
		`${randomName} should win next tournament with ${randomSynergy1}.`,
		`You should have a nice day and be silly - life does not have to be that serious all the time <:cyndaheart:1416512341213843518>`,
		`stop making hydrapple and make appletun instead, its a 250 12/12 <:250_12_12:1446467872770494528>`,
		`${randomName} should start coaching ${randomSynergy1}`,
		`Who is my sunshine? It's ${randomName} <3`,
		`${randomName}. Why are you always so right.`,
		`Enough gossip for today ...`,
		`You should ping ${randomName} <:OmeteKappa:1419992976678981664>`,
		`You should never ping ${randomName} <:eelstare:1433667241349742642>`,
		`I don't know, go ask ${randomName} how to play ${randomSynergy1}-${randomSynergy2} properly.`,
		`${randomName} should be timed out <:Angrytwig:1440529743391883345>`,
		`I would never ban ${randomName} for playing ${randomSynergy1} <:snorlaxsideeye:1429987764924846160>`,
		`Stop it. <:youwhat:1416513101607600279>`,
		`<:BoomPants:1443728658262130800>`,
		`can we talk about the geopolitical and economic state of the world right now`,
	];

	const randomVariation = pick(variations);
	await interaction.reply(useServerEmojis(randomVariation, interaction.guild));
}
