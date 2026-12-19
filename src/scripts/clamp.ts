export function clamp(value: number, smallest: number, largest: number): number {
	return Math.min(Math.max(value, smallest), largest);
}
