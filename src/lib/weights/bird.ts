export function getBirdWeightRange(animalName: string): {
	min: number;
	max: number;
} {
	const name = animalName.toLowerCase();

	if (
		name.includes("eagle") ||
		name.includes("hawk") ||
		name.includes("vulture") ||
		name.includes("condor") ||
		name.includes("osprey")
	) {
		return { min: 500, max: 10000 };
	}

	if (
		name.includes("albatross") ||
		name.includes("pelican") ||
		name.includes("swan") ||
		name.includes("goose") ||
		name.includes("crane") ||
		name.includes("stork")
	) {
		return { min: 2000, max: 15000 };
	}

	if (
		name.includes("duck") ||
		name.includes("teal") ||
		name.includes("merganser") ||
		name.includes("scoter") ||
		name.includes("eider")
	) {
		return { min: 300, max: 3000 };
	}

	if (
		name.includes("hummingbird") ||
		name.includes("kinglet") ||
		name.includes("warbler") ||
		name.includes("chickadee") ||
		name.includes("wren") ||
		name.includes("gnatcatcher")
	) {
		return { min: 10, max: 50 };
	}

	if (
		name.includes("owl") ||
		name.includes("nightjar") ||
		name.includes("potoo") ||
		name.includes("frogmouth")
	) {
		return { min: 100, max: 4000 };
	}

	if (
		name.includes("parrot") ||
		name.includes("macaw") ||
		name.includes("cockatoo") ||
		name.includes("parakeet") ||
		name.includes("lovebird")
	) {
		return { min: 30, max: 1500 };
	}

	if (
		name.includes("woodpecker") ||
		name.includes("flicker") ||
		name.includes("sapsucker")
	) {
		return { min: 30, max: 300 };
	}

	if (
		name.includes("heron") ||
		name.includes("egret") ||
		name.includes("bittern") ||
		name.includes("ibis") ||
		name.includes("spoonbill")
	) {
		return { min: 100, max: 4000 };
	}

	if (
		name.includes("gull") ||
		name.includes("tern") ||
		name.includes("skimmer") ||
		name.includes("jaeger") ||
		name.includes("skua")
	) {
		return { min: 100, max: 2000 };
	}

	if (name.includes("penguin")) {
		return { min: 1000, max: 50000 };
	}

	if (
		name.includes("grouse") ||
		name.includes("ptarmigan") ||
		name.includes("pheasant") ||
		name.includes("partridge") ||
		name.includes("quail") ||
		name.includes("turkey")
	) {
		return { min: 100, max: 10000 };
	}

	if (name.includes("dove") || name.includes("pigeon")) {
		return { min: 100, max: 500 };
	}

	if (
		name.includes("swift") ||
		name.includes("swallow") ||
		name.includes("martin")
	) {
		return { min: 10, max: 60 };
	}

	if (
		name.includes("sandpiper") ||
		name.includes("plover") ||
		name.includes("snipe") ||
		name.includes("godwit") ||
		name.includes("curlew") ||
		name.includes("turnstone")
	) {
		return { min: 100, max: 1000 };
	}

	if (
		name.includes("flycatcher") ||
		name.includes("kingbird") ||
		name.includes("phoebe") ||
		name.includes("pewee")
	) {
		return { min: 10, max: 50 };
	}

	if (
		name.includes("thrush") ||
		name.includes("robin") ||
		name.includes("bluebird") ||
		name.includes("solitaire")
	) {
		return { min: 100, max: 150 };
	}

	if (
		name.includes("sparrow") ||
		name.includes("bunting") ||
		name.includes("towhee") ||
		name.includes("junco")
	) {
		return { min: 10, max: 50 };
	}

	if (
		name.includes("finch") ||
		name.includes("siskin") ||
		name.includes("goldfinch") ||
		name.includes("rosefinch") ||
		name.includes("grosbeak")
	) {
		return { min: 100, max: 80 };
	}

	if (
		name.includes("tanager") ||
		name.includes("cardinal") ||
		name.includes("bunting")
	) {
		return { min: 15, max: 60 };
	}

	if (
		name.includes("jay") ||
		name.includes("crow") ||
		name.includes("raven") ||
		name.includes("magpie")
	) {
		return { min: 50, max: 1500 };
	}

	if (name.includes("starling") || name.includes("myna")) {
		return { min: 60, max: 150 };
	}

	if (name.includes("vireo") || name.includes("greenlet")) {
		return { min: 100, max: 30 };
	}

	if (name.includes("kingfisher")) {
		return { min: 100, max: 300 };
	}

	if (name.includes("trogon") || name.includes("quetzal")) {
		return { min: 40, max: 200 };
	}

	if (name.includes("booby") || name.includes("gannet")) {
		return { min: 700, max: 3500 };
	}

	if (name.includes("cormorant") || name.includes("shag")) {
		return { min: 300, max: 5000 };
	}

	if (
		name.includes("rail") ||
		name.includes("crake") ||
		name.includes("gallinule") ||
		name.includes("coot") ||
		name.includes("moorhen")
	) {
		return { min: 20, max: 2000 };
	}

	if (name.includes("tinamou")) {
		return { min: 40, max: 2000 };
	}

	if (name.includes("flamingo")) {
		return { min: 2000, max: 4000 };
	}

	if (name.includes("grebe")) {
		return { min: 100, max: 1600 };
	}

	return { min: 1000, max: 10000 };
}
