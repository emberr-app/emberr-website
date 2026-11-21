export interface Point {
	x: number;
	y: number;
}

export interface CardBox {
	x: number;
	y: number;
	width: number;
	height: number;
}

export interface EdgeDrawing {
	edgePath: string;
	arrowheadPath: string;
	labelPoint: Point;
}

const arrowWingLengthAtFullZoom = 9;
const arrowWingAngleInRadians = Math.PI / 6;
const shortestControlReach = 30;
const longestControlReach = 150;

export function edgeDrawingBetween(fromCard: CardBox, toCard: CardBox, zoom: number): EdgeDrawing {
	const fromCenter = { x: fromCard.x + fromCard.width / 2, y: fromCard.y + fromCard.height / 2 };
	const toCenter = { x: toCard.x + toCard.width / 2, y: toCard.y + toCard.height / 2 };
	const isSideBySide = Math.abs(toCenter.x - fromCenter.x) > Math.abs(toCenter.y - fromCenter.y);
	const sign = Math.sign(isSideBySide ? toCenter.x - fromCenter.x : toCenter.y - fromCenter.y) || 1;
	const startDirection = isSideBySide ? { x: sign, y: 0 } : { x: 0, y: sign };
	const start = {
		x: fromCenter.x + startDirection.x * (fromCard.width / 2),
		y: fromCenter.y + startDirection.y * (fromCard.height / 2)
	};
	const end = {
		x: toCenter.x - startDirection.x * (toCard.width / 2),
		y: toCenter.y - startDirection.y * (toCard.height / 2)
	};
	const distanceInWorldUnits = Math.hypot(end.x - start.x, end.y - start.y) / zoom;
	const reach = Math.min(Math.max(distanceInWorldUnits / 2, shortestControlReach), longestControlReach) * zoom;
	const firstControl = { x: start.x + startDirection.x * reach, y: start.y + startDirection.y * reach };
	const secondControl = { x: end.x - startDirection.x * reach, y: end.y - startDirection.y * reach };

	const backAngle = Math.atan2(secondControl.y - end.y, secondControl.x - end.x);
	const wingLength = arrowWingLengthAtFullZoom * zoom;
	const wingPoint = (angle: number) => ({ x: end.x + Math.cos(angle) * wingLength, y: end.y + Math.sin(angle) * wingLength });
	const firstWing = wingPoint(backAngle + arrowWingAngleInRadians);
	const secondWing = wingPoint(backAngle - arrowWingAngleInRadians);

	return {
		edgePath: `M${start.x} ${start.y} C${firstControl.x} ${firstControl.y} ${secondControl.x} ${secondControl.y} ${end.x} ${end.y}`,
		arrowheadPath: `M${firstWing.x} ${firstWing.y} L${end.x} ${end.y} L${secondWing.x} ${secondWing.y}`,
		labelPoint: {
			x: 0.125 * start.x + 0.375 * firstControl.x + 0.375 * secondControl.x + 0.125 * end.x,
			y: 0.125 * start.y + 0.375 * firstControl.y + 0.375 * secondControl.y + 0.125 * end.y
		}
	};
}
