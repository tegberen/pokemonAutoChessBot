export function getWildlifeWeightRange(animalName: string): {
	min: number;
	max: number;
} {
	const name = animalName.toLowerCase();

	if (name.includes("bear")) {
		return { min: 100, max: 700 };
	}

	//cats
	if (
		name.includes("cougar") ||
		name.includes("lynx") ||
		name.includes("bobcat") ||
		name.includes("jaguarundi") ||
		name.includes("ocelot")
	) {
		return { min: 10, max: 150 };
	}

	//dogs
	if (
		name.includes("wolf") ||
		name.includes("coyote") ||
		name.includes("fox") ||
		name.includes("red wolf") ||
		name.includes("gray wolf")
	) {
		return { min: 40, max: 120 };
	}
	//mammals
	if (
		name.includes("squirrel") ||
		name.includes("chipmunk") ||
		name.includes("rat") ||
		name.includes("mouse") ||
		name.includes("mole") ||
		name.includes("bat") ||
		name.includes("shrew") ||
		name.includes("vole")
	) {
		return { min: 0.1, max: 2 };
	}

	//reptiles
	if (
		name.includes("snake") ||
		name.includes("lizard") ||
		name.includes("turtle") ||
		name.includes("boa") ||
		name.includes("rattlesnake") ||
		name.includes("gecko")
	) {
		return { min: 0.1, max: 100 };
	}

	//amphibians
	if (
		name.includes("frog") ||
		name.includes("salamander") ||
		name.includes("newt") ||
		name.includes("toad")
	) {
		return { min: 0.01, max: 1 };
	}

	//apes
	if (
		name.includes("monkey") ||
		name.includes("gorilla") ||
		name.includes("chimpanzee") ||
		name.includes("orangutan") ||
		name.includes("bonobo") ||
		name.includes("howler monkey") ||
		name.includes("capuchin monkey")
	) {
		return { min: 20, max: 200 };
	}

	return { min: 1, max: 1000 };
}
