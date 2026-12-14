// A small web demonstration of named ranges, independent of the native applications.
export function initSampler(frame: HTMLElement) {
  if (!window.AudioContext) return;
  const es = document.documentElement.lang === "es";
  const toggle = frame.querySelector<HTMLButtonElement>(".listen")!;
  const source = frame.querySelector<HTMLAnchorElement>(".source")!;
  const timeline = frame.querySelector<HTMLElement>(".timeline")!;
  const range = frame.querySelector("input")!;
  const buttons = [...frame.querySelectorAll<HTMLButtonElement>(".passages button")];
  const stops = frame.querySelectorAll<SVGStopElement>(".played");
  const hint = frame.querySelector(".hint")!;
  const instruction = hint.textContent;
  const length = 24;
  const section = length / (buttons.length - 1);
  let context: AudioContext;
  let buffer: AudioBuffer;
  let player: AudioBufferSourceNode | undefined;
  let from = 0,
    to = length,
    position = 0,
    origin = 0,
    tick = 0;
  let loading = false;
  function paint() {
    const progress = position / length;
    range.value = String(position);
    range.setAttribute("aria-valuetext", position.toFixed(1) + (es ? " segundos" : " seconds"));
    timeline.style.setProperty("--spot", progress * 100 + "%");
    for (const stop of stops) stop.setAttribute("offset", String(progress));
  }
  function advance() {
    position = from + ((context.currentTime - origin) % (to - from));
    paint();
    tick = requestAnimationFrame(advance);
  }
  function pause() {
    if (player) {
      player.onended = null;
      player.stop();
      player.disconnect();
      player = undefined;
    }
    cancelAnimationFrame(tick);
    toggle.classList.remove("active");
    toggle.setAttribute("aria-label", toggle.dataset.start!);
  }
  function play() {
    pause();
    const node = context.createBufferSource();
    player = node;
    node.buffer = buffer;
    node.loop = to - from < length;
    node.loopStart = from;
    node.loopEnd = to;
    node.connect(context.destination);
    node.onended = () => {
      if (node !== player) return;
      pause();
      position = 0;
      paint();
    };
    origin = context.currentTime - (position - from);
    node.start(0, position);
    toggle.classList.add("active");
    toggle.setAttribute("aria-label", toggle.dataset.stop!);
    advance();
  }
  async function listen() {
    if (loading) return;
    loading = true;
    toggle.setAttribute("aria-busy", "true");
    try {
      context ??= new AudioContext();
      await context.resume();
      if (!buffer) {
        const response = await fetch(source.href);
        if (!response.ok) throw Error();
        buffer = await context.decodeAudioData(await response.arrayBuffer());
      }
      if (!document.hidden) play();
    } catch {
      pause();
      frame.classList.remove("live");
      source.focus();
    } finally {
      loading = false;
      toggle.removeAttribute("aria-busy");
    }
  }
  function choose(i: number) {
    from = i ? (i - 1) * section : 0;
    to = i ? i * section : length;
    buttons.forEach((b, k) => b.setAttribute("aria-pressed", String(k === i)));
    timeline.style.setProperty("--start", (from / length) * 100 + "%");
    timeline.style.setProperty("--end", (to / length) * 100 + "%");
    hint.textContent = i
      ? (es ? "En bucle" : "Loop") + " · " + buttons[i].textContent + " · " + from + "–" + to + " s"
      : instruction;
  }
  buttons.forEach(
    (button, i) =>
      (button.onclick = () => {
        choose(i);
        position = from;
        paint();
        listen();
      }),
  );
  range.oninput = () => {
    position = range.valueAsNumber;
    if (position < from || position >= to) choose(0);
    if (player) play();
    else paint();
  };
  toggle.onclick = () => {
    if (player) pause();
    else listen();
  };
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) pause();
  });
  frame.classList.add("live");
  paint();
}
