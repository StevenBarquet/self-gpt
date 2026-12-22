import type { ChatCompletionMessageParam } from "openai/resources";
import type { AiModel } from "src/SUPPORTED_MODELS";

export type Message = {
	role: ChatCompletionMessageParam["role"];
	content: string;
	model: AiModel;
	timestamp: string; // Date.toIsoString()
	context: boolean;
	original_context: boolean;
	is_image_prompt?: boolean;
	gpt: string; // foreign key to GPTs
	conversation: string; // foreign key to GPTs
};

/**
 * Columnas a leer de `messages`. Nunca "*": la columna generada `search` (tsvector) pesa y,
 * si se reinserta un mensaje leído (fork), Postgres rechaza escribir en una columna generada.
 */
export const MESSAGE_COLUMNS =
	"id, role, content, model, timestamp, context, is_image_prompt, original_context, gpt, conversation";

/** Fila que devuelve la RPC `search_messages`: la mejor coincidencia de cada conversación */
export type MessageSearchResult = {
	conversation: string;
	message_id: string;
	message_timestamp: string;
	role: Message["role"];
	snippet: string; // Coincidencias marcadas con [[ ]]
	rank: number;
	match_count: number;
};
