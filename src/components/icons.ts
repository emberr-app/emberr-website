import type { IconFunction } from 'reicon/createIcon';
import { appScreenIcons } from './appScreenIcons';
import Bell from 'reicon/icons/Bell';
import Calendar from 'reicon/icons/Calendar';
import ChatRoundDots from 'reicon/icons/ChatRoundDots';
import CheckSquare from 'reicon/icons/CheckSquare';
import ClapperboardPlay from 'reicon/icons/ClapperboardPlay';
import Cloud from 'reicon/icons/Cloud';
import Code from 'reicon/icons/Code';
import Database from 'reicon/icons/Database';
import Download from 'reicon/icons/Download';
import EyeClosed from 'reicon/icons/EyeClosed';
import Gallery from 'reicon/icons/Gallery';
import Globe from 'reicon/icons/Globe';
import Grid from 'reicon/icons/Grid';
import History from 'reicon/icons/History';
import Import from 'reicon/icons/Import';
import Key from 'reicon/icons/Key';
import LaptopMobile from 'reicon/icons/LaptopMobile';
import Link from 'reicon/icons/Link';
import ListArrowDown from 'reicon/icons/ListArrowDown';
import Lock from 'reicon/icons/Lock';
import Menu from 'reicon/icons/Menu';
import Microphone from 'reicon/icons/Microphone';
import Mobile from 'reicon/icons/Mobile';
import Moon from 'reicon/icons/Moon';
import Notes from 'reicon/icons/Notes';
import Palette from 'reicon/icons/Palette';
import Refresh from 'reicon/icons/Refresh';
import Server from 'reicon/icons/Server';
import Shapes from 'reicon/icons/Shapes';
import ShieldCheck from 'reicon/icons/ShieldCheck';
import Sun from 'reicon/icons/Sun';
import Text from 'reicon/icons/Text';
import Users from 'reicon/icons/Users';
import Widget from 'reicon/icons/Widget';
import Wifi from 'reicon/icons/Wifi';

const reiconIcons = {
	blocks: Widget,
	calendar: Calendar,
	sync: Refresh,
	themes: Palette,
	people: Users,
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
	shield: ShieldCheck,
	phone: Mobile,
	eyeOff: EyeClosed,
	wifi: Wifi,
	globe: Globe,
	import: Import,
	bell: Bell,
	notes: Notes,
	sun: Sun,
	moon: Moon,
	devices: LaptopMobile,
	cloud: Cloud,
	menu: Menu,
	server: Server,
	chat: ChatRoundDots,
	download: Download,
	history: History,
	lock: Lock
} satisfies Record<string, IconFunction>;

const iconsFromTheApp = {
	sparkle: appScreenIcons.sparkle,
	close: appScreenIcons.close
};

export type IconName = keyof typeof reiconIcons | keyof typeof iconsFromTheApp;

export type HighlightColorName = 'yellow' | 'lime' | 'red' | 'blue' | 'green' | 'orange' | 'pink' | 'purple';

export function outlineIconMarkup(icon: IconName): string {
	if (icon in iconsFromTheApp) return iconsFromTheApp[icon as keyof typeof iconsFromTheApp];
	return reiconIcons[icon as keyof typeof reiconIcons].iconData.O ?? '';
}
