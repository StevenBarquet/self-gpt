import type { Message } from "src/database/Messages/definitions";
import type { WithId } from "./typesUtils";

/** Página (base 1) donde cae un mensaje; el contexto original del GPT no se pagina */
export function getMessagePage(
	messages: WithId<Message>[],
	messageId: string,
	pageSize: number,
): number | undefined {
	const index = messages
		.filter((e) => !e.original_context)
		.findIndex((e) => e.id === messageId);
	return index < 0 ? undefined : Math.floor(index / pageSize) + 1;
}
