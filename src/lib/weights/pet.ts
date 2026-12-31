import {
	catBreeds,
	cattleBreeds,
	chickenBreeds,
	dogBreeds,
	donkeyBreeds,
	duckBreeds,
	goatBreeds,
	horseBreeds,
	pigBreeds,
	rabbitBreeds,
	sheepBreeds,
	turkeyBreeds,
	waterBuffaloBreeds,
} from "../../data/pets";

const petWeightMap: Record<string, { min: number; max: number }> = {
	catBreeds: { min: 3, max: 8 }, // small cats
	dogBreeds: { min: 4, max: 80 }, // all dogs (small to large)
	sheepBreeds: { min: 30, max: 120 },
	cattleBreeds: { min: 200, max: 1000 },
	donkeyBreeds: { min: 250, max: 400 },
	goatBreeds: { min: 25, max: 120 },
	pigBreeds: { min: 50, max: 350 },
	turkeyBreeds: { min: 5, max: 15 },
	chickenBreeds: { min: 1, max: 5 },
	duckBreeds: { min: 1, max: 7 },
	horseBreeds: { min: 350, max: 700 },
	rabbitBreeds: { min: 1, max: 6 },
	waterBuffaloBreeds: { min: 400, max: 900 },
};

export function getPetWeightRange(pet: string): { min: number; max: number } {
	if (catBreeds.includes(pet)) return petWeightMap.catBreeds;
	if (dogBreeds.includes(pet)) return petWeightMap.dogBreeds;
	if (sheepBreeds.includes(pet)) return petWeightMap.sheepBreeds;
	if (cattleBreeds.includes(pet)) return petWeightMap.cattleBreeds;
	if (donkeyBreeds.includes(pet)) return petWeightMap.donkeyBreeds;
	if (goatBreeds.includes(pet)) return petWeightMap.goatBreeds;
	if (pigBreeds.includes(pet)) return petWeightMap.pigBreeds;
	if (turkeyBreeds.includes(pet)) return petWeightMap.turkeyBreeds;
	if (chickenBreeds.includes(pet)) return petWeightMap.chickenBreeds;
	if (duckBreeds.includes(pet)) return petWeightMap.duckBreeds;
	if (horseBreeds.includes(pet)) return petWeightMap.horseBreeds;
	if (rabbitBreeds.includes(pet)) return petWeightMap.rabbitBreeds;
	if (waterBuffaloBreeds.includes(pet)) return petWeightMap.waterBuffaloBreeds;

	// Default fallback
	return { min: 1, max: 10 };
}
