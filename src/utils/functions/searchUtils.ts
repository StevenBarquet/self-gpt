/** Tramo de texto para resaltar coincidencias sin usar HTML crudo */
export type TextSegment = { text: string; match: boolean };

/** Minúsculas y sin acentos: "Canción" → "cancion" */
export function normalizeText(text: string): string {
	return text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}

function queryWords(query: string): string[] {
	return normalizeText(query).split(/\s+/).filter(Boolean);
}

/** Todas las palabras de la búsqueda aparecen en el texto (mismo criterio AND que la RPC) */
export function matchesQuery(text: string, query: string): boolean {
	const normalized = normalizeText(text);
	return queryWords(query).every((word) => normalized.includes(word));
}

/**
 * Parte `text` en tramos marcando las coincidencias de cada palabra de `query`, ignorando acentos.
 * Se normaliza carácter por carácter para poder mapear cada posición normalizada a la original.
 */
export function splitByQuery(text: string, query: string): TextSegment[] {
	const words = queryWords(query);
	if (!words.length) return [{ text, match: false }];

	let normalized = "";
	const originalIndex: number[] = [];
	for (let i = 0; i < text.length; i++) {
		for (const char of normalizeText(text[i])) {
			normalized += char;
			originalIndex.push(i);
		}
	}

	const marked = new Array<boolean>(text.length).fill(false);
	for (const word of words) {
		let from = normalized.indexOf(word);
		while (from !== -1) {
			for (let k = from; k < from + word.length; k++) marked[originalIndex[k]] = true;
			from = normalized.indexOf(word, from + word.length);
		}
	}

	return toSegments(text, marked);
}

/** Convierte un fragmento de `search_messages` (coincidencias entre [[ ]]) en tramos */
export function splitSnippet(snippet: string): TextSegment[] {
	return snippet
		.split(/(\[\[.*?\]\])/g)
		.filter(Boolean)
		.map((part) =>
			part.startsWith("[[") && part.endsWith("]]")
				? { text: part.slice(2, -2), match: true }
				: { text: part, match: false },
		);
}

function toSegments(text: string, marked: boolean[]): TextSegment[] {
	const segments: TextSegment[] = [];
	for (let i = 0; i < text.length; i++) {
		const last = segments[segments.length - 1];
		if (last && last.match === marked[i]) last.text += text[i];
		else segments.push({ text: text[i], match: marked[i] });
	}
	return segments;
}
