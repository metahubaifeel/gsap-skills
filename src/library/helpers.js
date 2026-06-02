/** Shared helpers for library demo stages */

export function stageHTML(inner) {
  return `<div class="demo-stage">${inner}</div>`;
}

export function boxes(n, cls = "demo-box") {
  return Array.from({ length: n }, (_, i) => `<div class="${cls}">${i + 1}</div>`).join("");
}

export function btn(label, cls = "demo-btn") {
  return `<button type="button" class="${cls}">${label}</button>`;
}

export function scrollStage(inner, height = 420) {
  return `<div class="demo-scroll-stage" style="height:${height}px"><div class="demo-scroll-content">${inner}</div></div>`;
}

export function killAll(ctx) {
  ctx?.revert?.();
  ctx?.kill?.();
}

export function replayBtn(container, fn) {
  const b = container.querySelector(".demo-replay");
  if (b) b.onclick = fn;
}
