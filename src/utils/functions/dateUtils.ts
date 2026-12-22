const RELATIVE_UNITS: [Intl.RelativeTimeFormatUnit, number][] = [
	["year", 31_536_000],
	["month", 2_592_000],
	["week", 604_800],
	["day", 86_400],
	["hour", 3_600],
	["minute", 60],
];

const relativeFormat = new Intl.RelativeTimeFormat("en", { numeric: "auto" });

/** "3 days ago", "yesterday", "just now" */
export function formatRelativeTime(isoDate: string): string {
	const diffSeconds = (new Date(isoDate).getTime() - Date.now()) / 1000;
	for (const [unit, seconds] of RELATIVE_UNITS) {
		if (Math.abs(diffSeconds) >= seconds) {
			return relativeFormat.format(Math.round(diffSeconds / seconds), unit);
		}
	}
	return "just now";
}
