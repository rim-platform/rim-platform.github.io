const demo = document.querySelector("#agent-demo-video");
const demoPlay = document.querySelector(".demo-play");
if (demo && demoPlay) {
  demoPlay.hidden = false;
  demoPlay.addEventListener("click", () => {
    demo.play().catch(() => demo.focus());
  });
  for (const link of document.querySelectorAll("[data-play-demo]")) {
    link.addEventListener("click", () => {
      demo.play().catch(() => demo.focus());
    });
  }
  demo.addEventListener("play", () => {
    if (document.activeElement === demoPlay) demo.focus();
    demoPlay.hidden = true;
  }, { once: true });
}

const tabs = [...document.querySelectorAll("[data-workflow-tab]")];
const panels = [...document.querySelectorAll("[data-workflow-panel]")];
function selectTab(tab, focus = false) {
  for (const item of tabs) {
    const selected = item === tab;
    item.setAttribute("aria-selected", String(selected));
    item.tabIndex = selected ? 0 : -1;
  }
  for (const panel of panels) panel.hidden = panel.id !== tab.getAttribute("aria-controls");
  if (focus) tab.focus();
}
if (tabs.length) {
  selectTab(tabs[0]);
  for (const [index, tab] of tabs.entries()) {
    tab.addEventListener("click", () => selectTab(tab));
    tab.addEventListener("keydown", (event) => {
      let next;
      if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
      if (event.key === "ArrowLeft") next = (index + tabs.length - 1) % tabs.length;
      if (event.key === "Home") next = 0;
      if (event.key === "End") next = tabs.length - 1;
      if (next === undefined) return;
      event.preventDefault();
      selectTab(tabs[next], true);
    });
  }
  function selectFromHash(hash = location.hash) {
    const target = document.getElementById(hash.slice(1));
    const panel = target?.closest("[data-workflow-panel]");
    const tab = tabs.find((item) => item.getAttribute("aria-controls") === panel?.id);
    if (!tab) return;
    selectTab(tab);
    requestAnimationFrame(() => target.scrollIntoView({ block: "start" }));
  }
  window.addEventListener("hashchange", () => selectFromHash());
  document.addEventListener("click", (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (link?.hash) selectFromHash(link.hash);
  });
  selectFromHash();
}

const zoom = document.querySelector(".zoom-dialog");
const zoomImage = zoom?.querySelector("img");
let zoomTrigger;

/** A short visible caption for an enlarged picture, from its trigger's label; the full description stays in the image's alt text. */
function shortCaption(button) {
  const label = (button.getAttribute("aria-label") || "Application screenshot").replace(/^Enlarge (the )?/i, "");
  return label.charAt(0).toUpperCase() + label.slice(1);
}

/** Shows the enlarged picture fitted to the window, or zoomed in around a point given as fractions of its width and height. */
function setZoomed(zoomed, x = 0.5, y = 0.5) {
  const viewport = zoom.querySelector(".zoom-viewport");
  const toggle = zoom.querySelector(".zoom-toggle");
  zoom.classList.toggle("is-zoomed", zoomed);
  if (toggle) {
    toggle.setAttribute("aria-pressed", String(zoomed));
    toggle.textContent = zoomed ? "Fit to screen" : "Zoom in";
  }
  if (!zoomed) {
    viewport.scrollTo(0, 0);
    return;
  }
  const centre = () => viewport.scrollTo(zoomImage.offsetWidth * x - viewport.clientWidth / 2, zoomImage.offsetHeight * y - viewport.clientHeight / 2);
  if (zoomImage.complete) centre();
  else zoomImage.addEventListener("load", centre, { once: true });
}
for (const button of document.querySelectorAll("[data-zoom]")) {
  button.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    const source = button.querySelector("img");
    const full = button.dataset.full || source.src;
    zoomImage.src = full;
    zoomImage.alt = source.alt;
    zoom.querySelector(".zoom-original").href = full;
    setZoomed(false);
    zoom.querySelector(".zoom-caption").textContent = shortCaption(button);
    zoomTrigger = button;
    zoom.showModal();
  });
}
zoom?.querySelector(".zoom-close").addEventListener("click", () => zoom.close());
zoom?.querySelector(".zoom-toggle")?.addEventListener("click", () => setZoomed(!zoom.classList.contains("is-zoomed")));
zoomImage?.addEventListener("click", (event) => {
  if (zoom.classList.contains("is-zoomed")) {
    setZoomed(false);
    return;
  }
  const bounds = zoomImage.getBoundingClientRect();
  setZoomed(true, (event.clientX - bounds.left) / bounds.width, (event.clientY - bounds.top) / bounds.height);
});
zoom?.addEventListener("click", (event) => {
  if (event.target !== zoom) return;
  const bounds = zoom.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) zoom.close();
});
zoom?.addEventListener("close", () => zoomTrigger?.focus());
