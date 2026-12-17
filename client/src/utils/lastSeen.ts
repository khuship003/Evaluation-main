import { formatClock } from '~/utils/format';

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();

/** "last seen today at 11:50 pm" / "yesterday at ..." / "12 Dec at ..." (empty when the time is unknown) */
export const formatLastSeen = (iso?: string | null, now: Date = new Date()): string => {
	if (!iso) return '';
	const date = new Date(iso);
	if (Number.isNaN(date.getTime())) return '';
	const days = Math.round((startOfDay(now) - startOfDay(date)) / 86_400_000);
	const time = formatClock(iso);
	if (days <= 0) return `last seen today at ${time}`;
	if (days === 1) return `last seen yesterday at ${time}`;
	const day = date.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: date.getFullYear() === now.getFullYear() ? undefined : 'numeric' });
	return `last seen ${day} at ${time}`;
};