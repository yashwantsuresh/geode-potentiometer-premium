import { WIDTH, HEIGHT } from "./render/geometry.js";
import { hitRail, pointerNode } from "./render/rails.js";
export function bindInput(canvas, puzzle, callbacks) {
  const controller = new AbortController(),
    signal = controller.signal;
  let gesture = null;
  function coordinates(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) * WIDTH) / rect.width,
      y: ((event.clientY - rect.top) * HEIGHT) / rect.height,
    };
  }
  document.addEventListener(
    "keydown",
    (event) => {
      if (
        callbacks.blocked() ||
        event.ctrlKey ||
        event.metaKey ||
        event.altKey ||
        event.repeat
      )
        return;
      const key = event.key.toLowerCase();
      if (
        ![
          "arrowleft",
          "arrowright",
          "arrowup",
          "arrowdown",
          "a",
          "d",
          "w",
          "s",
          " ",
          "r",
          "escape",
        ].includes(key)
      )
        return;
      event.preventDefault();
      if (key === "r") callbacks.restart();
      else if (key === "escape") callbacks.back();
      else if (key === " ") callbacks.move({ type: "wait" });
      else if (["arrowup", "w", "arrowdown", "s"].includes(key))
        callbacks.select(
          (callbacks.selected() +
            (["arrowup", "w"].includes(key) ? -1 : 1) +
            puzzle.weights.length) %
            puzzle.weights.length,
        );
      else
        callbacks.move({
          type: "step",
          index: callbacks.selected(),
          delta: ["arrowleft", "a"].includes(key) ? -1 : 1,
        });
    },
    { signal },
  );
  canvas.addEventListener(
    "pointerdown",
    (event) => {
      if (callbacks.blocked() || event.button !== 0) return;
      const { x, y } = coordinates(event),
        rail = hitRail(puzzle, x, y);
      if (!rail) return;
      callbacks.select(rail.index);
      canvas.focus({ preventScroll: true });
      const node = callbacks.state().nodes[rail.index];
      const intended = pointerNode(rail, x);
      gesture = {
        rail,
        x,
        node,
        intended,
        drag: intended === node,
        last: intended,
        moved: false,
      };
      canvas.setPointerCapture(event.pointerId);
    },
    { signal },
  );
  canvas.addEventListener(
    "pointermove",
    (event) => {
      if (!gesture?.drag || callbacks.blocked()) return;
      const { x } = coordinates(event),
        target = pointerNode(gesture.rail, x),
        index = gesture.rail.index;
      if (target === gesture.last || Math.abs(x - gesture.x) < 5) return;
      gesture.moved = true;
      gesture.last = target;
      while (
        callbacks.state().status === "playing" &&
        callbacks.state().nodes[index] !== target
      ) {
        const current = callbacks.state().nodes[index];
        callbacks.move({
          type: "step",
          index,
          delta: Math.sign(target - current),
        });
        if (callbacks.state().nodes[index] === current) break;
      }
    },
    { signal },
  );
  canvas.addEventListener(
    "pointerup",
    (event) => {
      if (!gesture) return;
      const { rail, intended, moved } = gesture;
      gesture = null;
      const current = callbacks.state().nodes[rail.index];
      if (!moved && intended !== current && !callbacks.blocked())
        callbacks.move({
          type: "step",
          index: rail.index,
          delta: Math.sign(intended - current),
        });
      if (canvas.hasPointerCapture(event.pointerId))
        canvas.releasePointerCapture(event.pointerId);
    },
    { signal },
  );
  canvas.addEventListener(
    "pointercancel",
    () => {
      gesture = null;
    },
    { signal },
  );
  return () => controller.abort();
}
