export const themeStorageKey = 'emberr-theme';

export const browserBarColorByTheme = {
	light: '#ffffff',
	dark: '#0a0a0a'
};

export type Theme = keyof typeof browserBarColorByTheme;
