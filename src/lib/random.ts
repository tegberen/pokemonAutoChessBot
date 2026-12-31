export function pick<T>(list: readonly T[]): T {
	return list[Math.floor(Math.random() * list.length)];
}

export function pickTwoDifferent<T>(list: readonly T[]): [T, T] {
	const first = pick(list);
	let second = pick(list);
	while (second === first) second = pick(list);
	return [first, second];
}

export function randomInt(min: number, max: number) {
	return Math.floor(Math.random() * (max - min + 1)) + min;
}
