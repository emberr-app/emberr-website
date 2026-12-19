export const englishShortWeekday = new Intl.DateTimeFormat('en-US', { weekday: 'short' });
export const englishLongWeekday = new Intl.DateTimeFormat('en-US', { weekday: 'long' });
export const englishLongDate = new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
export const englishLongMonthDay = new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric' });
export const englishShortMonthDay = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' });

export function dayFromToday(today: Date, dayOffset: number): Date {
	return new Date(today.getFullYear(), today.getMonth(), today.getDate() + dayOffset);
}

export function localIsoDate(day: Date): string {
	const month = String(day.getMonth() + 1).padStart(2, '0');
	const date = String(day.getDate()).padStart(2, '0');
	return `${day.getFullYear()}-${month}-${date}`;
}

export function showDatesAroundToday(container: HTMLElement) {
	const today = new Date();
	container.querySelectorAll<HTMLElement>('[data-day-offset]').forEach((chip) => {
		const day = dayFromToday(today, Number(chip.dataset.dayOffset));
		const weekdayLabel = chip.querySelector<HTMLElement>('[data-day-weekday]');
		const numberLabel = chip.querySelector<HTMLElement>('[data-day-number]');
		if (weekdayLabel) weekdayLabel.textContent = englishShortWeekday.format(day);
		if (numberLabel) numberLabel.textContent = String(day.getDate());
	});
}
