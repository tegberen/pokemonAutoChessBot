export function getFishWeightRange(fishName: string): {
	min: number;
	max: number;
} {
	const name = fishName.toLowerCase();

	//sharks and whales
	if (
		name.includes("whale") ||
		(name.includes("shark") &&
			(name.includes("great white") ||
				name.includes("basking") ||
				name.includes("whale shark") ||
				name.includes("megalodon")))
	) {
		return { min: 1000, max: 100000 };
	}

	//jmts
	if (
		name.includes("seal") ||
		name.includes("sea lion") ||
		name.includes("walrus") ||
		name.includes("shark")
	) {
		return { min: 100, max: 10000 };
	}

	//seijas
	if (
		name.includes("jelly") ||
		name.includes("shrimp") ||
		name.includes("prawn") ||
		(name.includes("crab") && !name.includes("crabby")) ||
		(name.includes("lobster") && Math.random() < 0.3)
	) {
		return { min: 0.1, max: 0.9 };
	}

	//mammal
	if (
		name.includes("tuna") ||
		name.includes("marlin") ||
		name.includes("swordfish") ||
		name.includes("sturgeon") ||
		name.includes("otter") ||
		name.includes("dolphin") ||
		name.includes("porpoise")
	) {
		return { min: 100, max: 1000 };
	}
	//fossils
	if (
		name.includes("megalodon") ||
		name.includes("mosasaurus") ||
		name.includes("plesiosaur") ||
		name.includes("dunkleosteus") ||
		name.includes("basilosaurus") ||
		name.includes("liopleurodon")
	) {
		return { min: 90000, max: 100000 };
	}

	return { min: 1, max: 100 };
}
