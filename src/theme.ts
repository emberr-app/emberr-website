export const themeStorageKey = 'emberr-theme';

export const browserBarColorByTheme = {
	light: '#f8f6f1',
	dark: '#080808'
};

export type Theme = keyof typeof browserBarColorByTheme;
