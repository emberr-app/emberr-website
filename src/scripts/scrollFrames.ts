export function runOnScrollFrames(update: () => void) {
	let isUpdateScheduled = false;

	function runScheduledUpdate() {
		isUpdateScheduled = false;
		update();
	}

	function scheduleUpdate() {
		if (isUpdateScheduled) return;
		isUpdateScheduled = true;
		requestAnimationFrame(runScheduledUpdate);
	}

	window.addEventListener('scroll', scheduleUpdate, { passive: true });
	window.addEventListener('resize', scheduleUpdate);
	update();
}
