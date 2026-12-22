import { useRef, useState } from "react";
import type { Conversation } from "src/database/Conversations/definitions";
import type { MessageSearchResult } from "src/database/Messages/definitions";
import { useSupabase } from "src/utils/app/useSupabase";
import { matchesQuery } from "src/utils/functions/searchUtils";
import type { WithId } from "src/utils/functions/typesUtils";

/** id del input: el atajo Ctrl/⌘+K del Layout lo enfoca aunque el panel esté cerrado */
export const CHAT_SEARCH_INPUT_ID = "chat-search-input";

const DEBOUNCE_MS = 300;
const MIN_MESSAGE_QUERY = 2;

/**
 * Búsqueda de la barra lateral: nombres al instante (en memoria) y contenido de mensajes vía RPC
 * con debounce. El debounce va en el onChange y no en un useEffect.
 */
export function useChatSearch(conversations: WithId<Conversation>[]) {
	// -----------------------CONSTS, HOOKS, STATES
	const { searchMessages } = useSupabase();
	const [query, setQuery] = useState("");
	const [messageResults, setMessageResults] = useState<MessageSearchResult[]>([]);
	const [isSearchingMessages, setIsSearchingMessages] = useState(false);
	const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);
	const lastRequestRef = useRef(0);

	const trimmedQuery = query.trim();
	const isActive = trimmedQuery.length > 0;
	const searchesMessages = trimmedQuery.length >= MIN_MESSAGE_QUERY;

	const nameMatches = isActive
		? conversations.filter((e) => matchesQuery(e.name ?? "", trimmedQuery))
		: [];

	// Solo resultados de conversaciones que siguen en el panel (pudieron borrarse tras buscar)
	const conversationById = new Map(conversations.map((e) => [e.id, e]));
	const messageMatches = messageResults.flatMap((result) => {
		const conversation = conversationById.get(result.conversation);
		return conversation ? [{ result, conversation }] : [];
	});

	// -----------------------MAIN METHODS
	function onChange(value: string) {
		setQuery(value);
		clearTimeout(timerRef.current);
		const requestId = ++lastRequestRef.current;
		const trimmed = value.trim();

		if (trimmed.length < MIN_MESSAGE_QUERY) {
			setMessageResults([]);
			setIsSearchingMessages(false);
			return;
		}

		setIsSearchingMessages(true);
		timerRef.current = setTimeout(async () => {
			const results = await searchMessages(trimmed);
			// Llegó tarde: el usuario ya escribió otra cosa
			if (requestId !== lastRequestRef.current) return;
			setMessageResults(results ?? []);
			setIsSearchingMessages(false);
		}, DEBOUNCE_MS);
	}

	const clear = () => onChange("");

	// -----------------------HOOK DATA
	return {
		query,
		trimmedQuery,
		onChange,
		clear,
		isActive,
		searchesMessages,
		isSearchingMessages,
		nameMatches,
		messageMatches,
		hasNoResults:
			isActive &&
			!nameMatches.length &&
			(!searchesMessages || (!isSearchingMessages && !messageMatches.length)),
	};
}
