import { dayFromToday, englishShortWeekday } from '../../scripts/datesAroundToday';

export type CalendarView = 'week' | 'day';

export interface CalendarCategory {
	color: string;
}

export interface CalendarItem {
	title: string;
	startHour: number;
	endHour: number;
	category?: CalendarCategory;
	isTask?: boolean;
	sideBySideIndex?: number;
	sideBySideCount?: number;
	movesOnPlay?: boolean;
}

export interface CalendarDay {
	items: CalendarItem[];
}

export const calendarCategories = {
	work: { color: '#a0c4ff' },
	personal: { color: '#ffd6a5' },
	health: { color: '#caffbf' },
	study: { color: '#bdb2ff' }
} satisfies Record<string, CalendarCategory>;

export const calendarViewLabels: Record<CalendarView, string> = {
	week: 'Week',
	day: 'Day'
};

export const calendarHourHeightInDp = 72;

const sundayIndex = 0;
const noonHour = 12;
const minutesInHour = 60;
const daysShownInView: Record<CalendarView, number> = { week: 7, day: 1 };
const weekdayLetterFormat = new Intl.DateTimeFormat('en-US', { weekday: 'narrow' });

function hourOnTwelveHourClock(wholeHour: number): number {
	const hourAfterNoon = wholeHour % noonHour;
	if (hourAfterNoon === 0) return noonHour;
	return hourAfterNoon;
}

function isBeforeNoon(wholeHour: number): boolean {
	return wholeHour < noonHour;
}

function clockTime(hourWithFraction: number): string {
	const wholeHour = Math.floor(hourWithFraction);
	const minutes = Math.round((hourWithFraction - wholeHour) * minutesInHour);
	const suffix = isBeforeNoon(wholeHour) ? 'am' : 'pm';
	return `${hourOnTwelveHourClock(wholeHour)}:${String(minutes).padStart(2, '0')} ${suffix}`;
}

export function calendarHourLabel(wholeHour: number): string {
	const suffix = isBeforeNoon(wholeHour) ? 'AM' : 'PM';
	return `${hourOnTwelveHourClock(wholeHour)} ${suffix}`;
}

export function hoursSinceMidnight(time: Date): number {
	return time.getHours() + time.getMinutes() / minutesInHour;
}

export function isHourVisible(hour: number, firstVisibleHour: number, visibleHourCount: number): boolean {
	return hour >= firstVisibleHour && hour < firstVisibleHour + visibleHourCount;
}

export function calendarTimeRangeText(startHour: number, endHour: number): string {
	return `${clockTime(startHour)} - ${clockTime(endHour)}`;
}

export function calendarDatesShown(today: Date, view: CalendarView): Date[] {
	const firstDayOffset = view === 'week' ? -today.getDay() : 0;
	return Array.from({ length: daysShownInView[view] }, (_, index) => dayFromToday(today, firstDayOffset + index));
}

export function calendarDayLabel(date: Date, view: CalendarView): string {
	const weekday = view === 'week' ? weekdayLetterFormat.format(date) : englishShortWeekday.format(date);
	return `${weekday} ${date.getDate()}`;
}

export function isSunday(date: Date): boolean {
	return date.getDay() === sundayIndex;
}

export function isSameDay(first: Date, second: Date): boolean {
	return first.toDateString() === second.toDateString();
}
