const reduce = matchMedia("(prefers-reduced-motion: reduce)");
const save = (navigator as Navigator & { connection?: { saveData: boolean } }).connection?.saveData;
const modal = document.querySelector<HTMLDialogElement>("#viewer")!;
let expanded: HTMLVideoElement | null = null;
const players = document.querySelectorAll<HTMLElement>("[data-player]");
function setLabel(button: HTMLButtonElement, active: boolean) {
  button.dataset.active = String(active);
  button.title = active ? button.dataset.on! : button.dataset.off!;
  button.setAttribute("aria-label", button.title);
}
for (const frame of players) {
  const v = frame.querySelector("video")!,
    play = frame.querySelector<HTMLButtonElement>("[data-play]")!;
  const sound = frame.querySelector<HTMLButtonElement>("[data-sound]");
  const container = v.parentElement!;
  let manuallyPaused = false,
    visible = false;
  v.controls = false;
  frame.classList.add("ready");
  const update = () => {
    setLabel(play, !v.paused);
    frame.classList.toggle("running", !v.paused);
    if (sound) setLabel(sound, !v.muted);
  };
  const start = () =>
    v.play().catch(() => {
      if (v.error) v.controls = true;
      update();
    });
  const sync = () => {
    if (expanded === v) return;
    if (!visible || document.hidden || expanded) {
      v.pause();
      if (!visible) v.muted = true;
    } else if (!manuallyPaused && !reduce.matches && !save) start();
  };
  const observer = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.24;
      sync();
    },
    { threshold: [0, 0.24] },
  );
  observer.observe(frame);
  document.addEventListener("visibilitychange", sync);
  reduce.addEventListener("change", () => {
    if (reduce.matches) v.pause();
    else sync();
  });
  for (const name of ["play", "pause", "volumechange"]) v.addEventListener(name, update);
  const toggle = () => {
    manuallyPaused = !v.paused;
    if (v.paused) start();
    else v.pause();
  };
  play.onclick = toggle;
  v.onclick = () => {
    if (!v.controls) toggle();
  };
  if (sound)
    sound.onclick = () => {
      v.muted = !v.muted;
      if (!v.muted) {
        manuallyPaused = false;
        start();
      }
    };
  frame.querySelector<HTMLButtonElement>("[data-expand]")!.onclick = () => {
    expanded = v;
    modal.append(v);
    v.controls = true;
    modal.showModal();
    document.dispatchEvent(new Event("playerchange"));
    start();
    modal.addEventListener(
      "close",
      () => {
        manuallyPaused = v.paused;
        v.pause();
        v.muted = true;
        v.controls = false;
        container.append(v);
        expanded = null;
        document.dispatchEvent(new Event("playerchange"));
      },
      { once: true },
    );
  };
  document.addEventListener("playerchange", sync);
  update();
}
modal.onclick = (e) => {
  if (e.target === modal) modal.close();
};
const menu = document.querySelector<HTMLButtonElement>("#menu")!;
const nav = document.querySelector<HTMLElement>("#navigation")!;
function showMenu(open: boolean) {
  menu.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("open", open);
  if (open) nav.querySelector("a")?.focus();
}
menu.onclick = () => showMenu(!nav.classList.contains("open"));
document.addEventListener("click", (e) => {
  if (!menu.contains(e.target as Node)) showMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("open")) {
    showMenu(false);
    menu.focus();
  }
});
for (const button of document.querySelectorAll<HTMLButtonElement>("[data-filter]")) {
  button.onclick = () => {
    document
      .querySelectorAll("[data-filter]")
      .forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
    document.querySelectorAll<HTMLElement>("[data-group]").forEach((card) => {
      card.hidden = button.dataset.filter !== "all" && card.dataset.group !== button.dataset.filter;
    });
  };
}
