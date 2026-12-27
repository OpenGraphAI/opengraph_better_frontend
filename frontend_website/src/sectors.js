// "An Open Memory Schema For The Physical World" cards. Swap the clips, posters
// or routes here. `label` is not shown; it names the link for screen readers.
export const SECTORS = [
  {
    label: "Creative",
    href: "/creative",
    video: "/video/street-view.mp4",
    poster: "/video/street-view-poster.webp",
    alt: "City street scenes: pedestrians at a crossing, a fruit market and a parked delivery bike",
  },
  {
    label: "Physical AI",
    href: "/physical-ai",
    video: "/video/robotics.mp4",
    poster: "/video/robotics-poster.webp",
    alt: "Robots at work: a rover inspecting pipes, a humanoid moving a mug and a drone beside a tower",
  },
  {
    label: "Government",
    href: "/government",
    video: "/video/audio.mp4",
    poster: "/video/audio-poster.webp",
    alt: "A woman wearing smart glasses and earbuds as her speech becomes a graph, then running with live health readings",
  },
];

const ARROW_PATH =
  "M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z";

function createMedia({ video, poster, alt }) {
  const clip = document.createElement("video");
  Object.assign(clip, { src: video, poster, preload: "none", muted: true, defaultMuted: true, loop: true, playsInline: true });
  clip.setAttribute("aria-label", alt);
  clip.className = "sector-card-media";
  return clip;
}

function createCard(sector) {
  const item = document.createElement("li");
  const link = document.createElement("a");
  link.className = "sector-card";
  link.href = sector.href;
  link.setAttribute("aria-label", sector.label);

  const bar = document.createElement("span");
  bar.className = "sector-card-bar";
  bar.insertAdjacentHTML(
    "beforeend",
    `<span class="sector-card-arrow" aria-hidden="true"><svg viewBox="0 0 256 256"><path d="${ARROW_PATH}" /></svg></span>`,
  );

  link.append(createMedia(sector), bar);
  item.append(link);
  return item;
}

// Clips load and play only while on screen; reduced motion keeps the poster.
function playInView(clips) {
  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) target.play().catch(() => {});
      else target.pause();
    }
  });
  clips.forEach((clip) => observer.observe(clip));
}

export function initialiseSectors() {
  const section = document.querySelector("[data-sectors]");
  const list = section?.querySelector("[data-sectors-list]");
  if (!list) return;
  list.replaceChildren(...SECTORS.map(createCard));

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  playInView(list.querySelectorAll("video"));
  section.classList.add("is-armed");
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    section.classList.remove("is-armed");
    observer.disconnect();
  }, { threshold: 0.2 });
  observer.observe(section);
}
