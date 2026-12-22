// ---Dependencies
import type { ReactElement } from "react";
import type { TextSegment } from "src/utils/functions/searchUtils";
// ---Styles
import style from "./HighlightedText.module.scss";

interface Props {
	segments: TextSegment[];
}

/**
 * HighlightedText Component: Pinta las coincidencias con <mark> como nodos de React, nunca con
 * innerHTML (el texto de los mensajes puede traer HTML)
 */
export function HighlightedText({ segments }: Props): ReactElement {
	// -----------------------RENDER
	return (
		<span className={style.HighlightedText}>
			{segments.map((segment, i) =>
				segment.match ? (
					// biome-ignore lint/suspicious/noArrayIndexKey: tramos estáticos derivados del texto
					<mark key={i}>{segment.text}</mark>
				) : (
					segment.text
				),
			)}
		</span>
	);
}
