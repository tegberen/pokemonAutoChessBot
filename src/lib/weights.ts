// typical adult weights in grams; the first rule whose word ends a word of the
// name wins, so specific names go before the families they end with
type Rule = [words: string, min: number, max: number];

const kg = 1000;
const tonne = 1000 * kg;

const FISH: Rule[] = [
	["whale shark", 10 * tonne, 20 * tonne],
	["basking shark", 2 * tonne, 5 * tonne],
	["megalodon", 30 * tonne, 60 * tonne],
	[
		"great white shark|tiger shark|greenland shark|sleeper shark",
		300 * kg,
		1100 * kg,
	],
	[
		"megamouth shark|thresher shark|mako|hammerhead|sixgill shark",
		100 * kg,
		500 * kg,
	],
	[
		"dogfish|catshark|carpetshark|lanternshark|cookiecutter shark|dwarf shark",
		200,
		8 * kg,
	],
	["shark", 15 * kg, 150 * kg],
	["blue whale", 80 * tonne, 150 * tonne],
	[
		"fin whale|sei whale|right whale|bowhead|bowhead whale|sperm whale|humpback whale|gray whale",
		20 * tonne,
		70 * tonne,
	],
	["killer whale|orca", 2 * tonne, 6 * tonne],
	[
		"beluga|beluga whale|narwhal|pilot whale|beaked whale|minke whale",
		700 * kg,
		8 * tonne,
	],
	["whalefish|whale catfish", 5, 200],
	["whale", 2 * tonne, 15 * tonne],
	["porpoise|dolphin", 45 * kg, 200 * kg],
	["elephant seal", 600 * kg, 3 * tonne],
	["walrus", 600 * kg, 1500 * kg],
	["sea lion|seal", 60 * kg, 300 * kg],
	["manatee|dugong", 250 * kg, 600 * kg],
	["otter", 4 * kg, 40 * kg],
	["mola|sunfish mola|ocean sunfish", 200 * kg, 1000 * kg],
	["sunfish|bluegill|crappie", 80, 700],
	["marlin|swordfish|sailfish", 40 * kg, 450 * kg],
	["bluefin tuna", 100 * kg, 450 * kg],
	["tuna|albacore", 4 * kg, 80 * kg],
	["sturgeon|paddlefish", 10 * kg, 200 * kg],
	["arapaima", 50 * kg, 180 * kg],
	["halibut", 10 * kg, 130 * kg],
	["grouper", 3 * kg, 80 * kg],
	["sawfish", 80 * kg, 350 * kg],
	["stingray|ray|skate", 1 * kg, 40 * kg],
	["moray|conger", 1 * kg, 20 * kg],
	["eel", 200, 4 * kg],
	["wels catfish|flathead catfish|blue catfish", 5 * kg, 60 * kg],
	["catfish", 100, 8 * kg],
	["salmon|beachsalmon", 1500, 15 * kg],
	["trout|char|grayling|whitefish", 200, 5 * kg],
	[
		"pike|muskellunge|gar|barracuda|barramundi|amberjack|kingfish|trevally|cobia|wahoo",
		1 * kg,
		30 * kg,
	],
	["cod|pollock|hake|lingcod|snapper|jack|escolar|tilefish", 500, 15 * kg],
	[
		"carp|buffalo|bass|drum|croaker|lungfish|bowfin|redfish|sheephead|bream|tilapia|mullet|bonito|mackerel|flounder|sole|dab|pickerel|rockfish|shad|sucker|bluefish|bonefish|milkfish|bangus|arowana|angler|anglerfish|monkfish",
		200,
		6 * kg,
	],
	[
		"perch|whiting|herring|sardine|smelt|lamprey|wrasse|gurnard|searobin|parrotfish|surgeonfish|tang|rudderfish|roughy|dory|flathead|cichlid|chub|squawfish|lionfish|triggerfish|boxfish|blowfish|puffer|porcupinefish|cuttlefish|squid|octopus|snakehead",
		100,
		2 * kg,
	],
	["lobster", 450, 4 * kg],
	["king crab|coconut crab|spider crab", 1 * kg, 6 * kg],
	["fiddler crab|pea crab|hermit crab", 2, 60],
	["crab", 100, 1500],
	["prawn|shrimp|krill", 1, 60],
	["nettle|jelly|jellyfish", 20, 5 * kg],
	[
		"danio|tetra|rasbora|guppy|molly|swordtail|killifish|pupfish|rivuline|goby|minnow|darter|stickleback|shiner|dace|seahorse|pipefish|clownfish|anemonefish|betta|gourami|corydoras|loach|barb|hatchetfish|lampfish|viperfish|dragonfish|clingfish|cardinalfish|anchovy|silverside|glassfish|rainbowfish|archerfish|blenny|basslet|noodlefish|bitterling|bleak|pleco|knifefish|angelfish",
		1,
		250,
	],
];
const OTHER_FISH: Rule = ["", 50, 3 * kg];

const BIRD: Rule[] = [
	["ostrich", 90 * kg, 140 * kg],
	["cassowary", 30 * kg, 70 * kg],
	["emu|rhea", 20 * kg, 45 * kg],
	["emperor penguin|king penguin", 10 * kg, 40 * kg],
	["penguin", 1 * kg, 8 * kg],
	["condor", 8 * kg, 15 * kg],
	["albatross", 2 * kg, 11 * kg],
	["swan|pelican|bustard|turkey|peafowl|peacock", 3 * kg, 12 * kg],
	["vulture|griffon", 2 * kg, 11 * kg],
	["eagle", 1 * kg, 6 * kg],
	["crane|stork|flamingo|goose", 1500, 7 * kg],
	[
		"nighthawk|nightjar|whip-poor-will|poorwill|frogmouth|potoo|widow|pauraque",
		40,
		600,
	],
	[
		"sparrowhawk|goshawk|hawk|buzzard|harrier|kite|osprey|falcon|caracara",
		150,
		2 * kg,
	],
	["kestrel|merlin|falconet", 40, 300],
	[
		"bee hummingbird|hummingbird|hermit|sunbeam|emerald|sapphire|woodstar|coquette|mango|sylph|hillstar|metaltail|puffleg|inca|sabrewing|starfrontlet|coronet|brilliant|thorntail|violetear|barbthroat|goldentail|woodnymph|mountain-gem|carib|lancebill|streamertail|plumeleteer|hummer|racket-tail|sunangel|sheartail|violet-ear|jacobin|topaz|plovercrest",
		2,
		12,
	],
	["swiftlet", 6, 20],
	["swift|swallow|martin", 10, 120],
	["owlet", 40, 250],
	["boobook|owl", 80, 2500],
	[
		"pheasant|grouse|guineafowl|curassow|guan|chachalaca|junglefowl|monal|tragopan|ptarmigan|prairie-chicken|chukar|capercaillie",
		400,
		4 * kg,
	],
	["buttonquail|quail|bobwhite", 40, 250],
	["partridge|francolin|sandgrouse|tinamou|snowcock", 200, 1500],
	[
		"cormorant|shag|booby|gannet|heron|ibis|spoonbill|scoter|eider|duck|shelduck|merganser|loon|mallard|wigeon|pintail|pochard|scaup|goldeneye|shoveler|gadwall|garganey|canvasback|redhead|bufflehead|smew|brant|screamer|needletail|oilbird",
		500,
		3500,
	],
	[
		"teal|grebe|bittern|egret|shearwater|fulmar|puffin|coot|gull|skua|frigatebird",
		200,
		1800,
	],
	["petrel|prion|tern|noddy|auklet|murrelet|phalarope", 30, 700],
	[
		"rail|crake|gallinule|moorhen|swamphen|lapwing|plover|sandpiper|snipe|curlew|godwit|dotterel|avocet|stilt|oystercatcher|jacana",
		30,
		900,
	],
	["macaw|cockatoo", 300, 1600],
	["parakeet|parrotlet|lorikeet|lovebird|budgerigar", 25, 180],
	["parrot|amazon|lory", 100, 600],
	["hornbill|toucan", 250, 3 * kg],
	["toucanet|aracari", 100, 350],
	["raven", 700, 1800],
	["crow|rook|chough|magpie|currawong", 150, 700],
	["jay|jackdaw|treepie|nutcracker", 60, 300],
	["pigeon|dove|cuckoo|coucal|malkoha", 40, 700],
	["kingfisher|motmot|trogon|quetzal|roller", 30, 350],
	["woodpecker|barbet|flicker|woodcreeper|woodhoopoe|sapsucker", 25, 300],
	[
		"thrush|starling|myna|mynah|oriole|blackbird|grackle|thrasher|shrike|grosbeak|leafbird|paradise|drongo",
		30,
		250,
	],
	[
		"tit|wren|warbler|kinglet|goldcrest|firecrest|gnatcatcher|tyrannulet|sunbird|flowerpecker|white-eye|euphonia|siskin",
		5,
		30,
	],
];
const SMALL_BIRD: Rule = ["", 8, 90];

const WILDLIFE: Rule[] = [
	["bison", 350 * kg, 900 * kg],
	["moose", 300 * kg, 600 * kg],
	["elk", 200 * kg, 450 * kg],
	["polar bear|brown bear|grizzly bear", 150 * kg, 600 * kg],
	["panda bear|panda", 4 * kg, 120 * kg],
	["bear", 50 * kg, 250 * kg],
	["caribou|reindeer", 80 * kg, 200 * kg],
	["deer", 25 * kg, 130 * kg],
	["goat", 45 * kg, 130 * kg],
	["cougar|panther|jaguar", 35 * kg, 100 * kg],
	["wolf|dog", 20 * kg, 60 * kg],
	["coyote|lynx|bobcat|ocelot|wolverine|peccary", 7 * kg, 30 * kg],
	["anaconda|boa", 3 * kg, 60 * kg],
	["dragon|monster", 300, 70 * kg],
	["tortoise", 2 * kg, 40 * kg],
	["turtle|slider", 200, 12 * kg],
	["beaver|porcupine", 5 * kg, 25 * kg],
	[
		"raccoon|badger|fox|jaguarundi|coati|anteater|tamandua|armadillo",
		2 * kg,
		14 * kg,
	],
	["gorilla", 70 * kg, 200 * kg],
	["orangutan|chimpanzee|bonobo", 30 * kg, 100 * kg],
	["macaque|marmoset|tamarin", 300, 12 * kg],
	["wapiti", 200 * kg, 450 * kg],
	["monkey", 500, 15 * kg],
	["groundhog|marmot|skunk|opossum|jackrabbit|hare|iguana|marten", 900, 6 * kg],
	["rabbit|cottontail|muskrat|mink", 500, 2 * kg],
	["squirrel|gopher|woodrat|rat|weasel|ermine", 60, 700],
	[
		"rattlesnake|copperhead|cottonmouth|moccasin|viper|sistrurus[a-z ]*|crotalus[a-z ]*",
		100,
		3 * kg,
	],
	["kingsnake|ratsnake|coachwhip|whipsnake|racer", 150, 1500],
	["snake", 10, 600],
	["chipmunk", 30, 130],
	["mouse|vole|lemming|titmouse", 8, 80],
	["shrew", 2, 25],
	["mole", 30, 150],
	["bat|myotis", 4, 40],
	["toad|frog|frogs|treefrog|peeper", 2, 400],
	["salamander|newt|ensatina", 2, 80],
	["lizard|skink|whiptail|anole|basilisk|chameleon|willardi", 3, 250],
];
const OTHER_WILDLIFE: Rule = ["", 100, 3 * kg];

function weigher(rules: Rule[], fallback: Rule) {
	const patterns = rules.map(
		([words, min, max]) =>
			[new RegExp(`(${words})(?![a-z])`), min, max] as const,
	);
	return (animal: string) => {
		const name = animal.toLowerCase();
		const rule = patterns.find(([pattern]) => pattern.test(name));
		const [min, max] = rule ? [rule[1], rule[2]] : [fallback[1], fallback[2]];
		return { min, max };
	};
}

export const fishWeightRange = weigher(FISH, OTHER_FISH);
export const birdWeightRange = weigher(BIRD, SMALL_BIRD);
export const wildlifeWeightRange = weigher(WILDLIFE, OTHER_WILDLIFE);

export function formatWeight(grams: number) {
	if (grams < kg) return `${grams}g`;
	if (grams < tonne) return `${Number((grams / kg).toFixed(1))}kg`;
	return `${Number((grams / tonne).toFixed(1))} tonnes`;
}
