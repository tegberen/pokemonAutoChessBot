const HEADERS = { "User-Agent": "discord-bot/1.0" };
const TIMEOUT_MS = 10_000;
const MAX_IMAGE_BYTES = 8 * 1024 * 1024;

async function request(url: string) {
	const response = await fetch(url, {
		headers: HEADERS,
		signal: AbortSignal.timeout(TIMEOUT_MS),
	});
	if (!response.ok) throw new Error(`${response.status} from ${url}`);
	return response;
}

export async function fetchJson<T = unknown>(url: string): Promise<T> {
	return (await (await request(url)).json()) as T;
}

// null instead of a throw, so a command can still answer without its picture
export async function fetchImage(url: string): Promise<Buffer | null> {
	try {
		const response = await request(url);
		if (!response.headers.get("content-type")?.startsWith("image/"))
			return null;
		const image = Buffer.from(await response.arrayBuffer());
		return image.length <= MAX_IMAGE_BYTES ? image : null;
	} catch (error) {
		console.error("Image not loaded:", error);
		return null;
	}
}
