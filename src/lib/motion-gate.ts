/**
 * Inline <head> script, runs before first paint: marks the page "motion may run" (html.motion)
 * so split headings can wait hidden for the motion script. A watchdog removes the mark if the
 * script hasn't started (html.motion-ready) within 3 seconds, so nothing stays hidden.
 */
export const motionGateScript = `document.documentElement.classList.add("motion");setTimeout(function(){var h=document.documentElement;if(!h.classList.contains("motion-ready"))h.classList.remove("motion")},3000);`;
