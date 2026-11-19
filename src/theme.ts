export const themeStorageKey = 'emberr-theme';

export const browserBarColorByTheme = {
	light: '#f6f0e3',
	dark: '#080808'
};

export type Theme = keyof typeof browserBarColorByTheme;
