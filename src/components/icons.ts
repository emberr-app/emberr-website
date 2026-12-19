import type { IconFunction } from 'reicon/createIcon';
import { appScreenIcons } from './appScreenIcons';
import ArrowRightUp from 'reicon/icons/ArrowRightUp';
import CheckSquare from 'reicon/icons/CheckSquare';
import ClapperboardPlay from 'reicon/icons/ClapperboardPlay';
import Code from 'reicon/icons/Code';
import Database from 'reicon/icons/Database';
import Download3 from 'reicon/icons/Download3';
import Gallery from 'reicon/icons/Gallery';
import Grid from 'reicon/icons/Grid';
import Handshake from 'reicon/icons/Handshake';
import Heart from 'reicon/icons/Heart';
import Key from 'reicon/icons/Key';
import Link from 'reicon/icons/Link';
import ListArrowDown from 'reicon/icons/ListArrowDown';
import Menu from 'reicon/icons/Menu';
import Microphone from 'reicon/icons/Microphone';
import Moon from 'reicon/icons/Moon';
import Shapes from 'reicon/icons/Shapes';
import Sun from 'reicon/icons/Sun';
import Text from 'reicon/icons/Text';

const reiconIcons = {
	text: Text,
	checkbox: CheckSquare,
	toggle: ListArrowDown,
	table: Grid,
	database: Database,
	canvas: Shapes,
	code: Code,
	image: Gallery,
	voice: Microphone,
	link: Link,
	key: Key,
	film: ClapperboardPlay,
	sun: Sun,
	moon: Moon,
	menu: Menu,
	download: Download3,
	handshake: Handshake,
	heart: Heart,
	arrowUpRight: ArrowRightUp
} satisfies Record<string, IconFunction>;

const iconsFromTheApp = {
	close: appScreenIcons.close,
	github: appScreenIcons.github
};

export type IconName = keyof typeof reiconIcons | keyof typeof iconsFromTheApp;

export function outlineIconMarkup(icon: IconName): string {
	if (icon in iconsFromTheApp) return iconsFromTheApp[icon as keyof typeof iconsFromTheApp];
	return reiconIcons[icon as keyof typeof reiconIcons].iconData.O ?? '';
}
