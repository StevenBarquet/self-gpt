// ---Dependencies
import { Icon } from "@iconify/react";
import type { ReactElement } from "react";
import type { Conversation } from "src/database/Conversations/definitions";
import type { GPT } from "src/database/GPTs/definitions";
import type { MessageSearchResult } from "src/database/Messages/definitions";
import type { WithId } from "src/utils/functions/typesUtils";
// ---Components
import { DynamicIcon } from "src/common/DynamicIcon/DynamicIcon";
import { HighlightedText } from "../HighlightedText/HighlightedText";
// ---Config
import { formatRelativeTime } from "src/utils/functions/dateUtils";
import { splitSnippet } from "src/utils/functions/searchUtils";
// ---Styles
import style from "./SearchResultCard.module.scss";

interface Props {
	result: MessageSearchResult;
	conversation: WithId<Conversation>;
	gpt?: WithId<GPT>;
	onOpen: (conversationId: string, messageId: string) => void;
}

/**
 * SearchResultCard Component: Mejor coincidencia de una conversación, con fragmento resaltado
 */
export function SearchResultCard({
	result,
	conversation,
	gpt,
	onOpen,
}: Props): ReactElement {
	// -----------------------CONSTS, HOOKS, STATES
	const isUser = result.role === "user";
	// -----------------------RENDER
	return (
		<button
			type="button"
			className={style.SearchResultCard}
			onClick={() => onOpen(conversation.id, result.message_id)}
		>
			{gpt && <DynamicIcon icon={gpt.icon} />}
			<section>
				<header>
					<strong>{conversation.name}</strong>
					<small>{formatRelativeTime(result.message_timestamp)}</small>
				</header>
				<p>
					<Icon
						icon={isUser ? "mdi:account-outline" : "mdi:robot-outline"}
						aria-label={isUser ? "Your message" : "AI answer"}
					/>
					<HighlightedText segments={splitSnippet(result.snippet)} />
				</p>
				{result.match_count > 1 && (
					<small className="matches">{result.match_count} matches</small>
				)}
			</section>
		</button>
	);
}
