// "An Open Memory Schema For The Physical World" cards. Swap the placeholder
// media or routes here; set `video` (and keep `image` as its poster) to play a
// clip instead of a still.
export const SECTORS = [
  {
    label: "Creative",
    href: "/creative",
    image: "https://picsum.photos/seed/opengraph-creative/1200/900",
    alt: "Film crew reviewing footage on a monitor in a studio",
  },
  {
    label: "Physical AI",
    href: "/physical-ai",
    image: "https://picsum.photos/seed/opengraph-physical-ai/1200/900",
    alt: "Robot arm picking parts from a workbench",
  },
  {
    label: "Government",
    href: "/government",
    image: "https://picsum.photos/seed/opengraph-government/1200/900",
    alt: "Operators watching camera feeds in a public safety control room",
  },
];

const ARROW_PATH =
  "M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z";

function createMedia({ image, video, alt }) {
  if (video) {
    const clip = document.createElement("video");
    Object.assign(clip, { src: video, poster: image, muted: true, loop: true, playsInline: true, autoplay: true });
    clip.setAttribute("aria-label", alt);
    clip.className = "sector-card-media";
    return clip;
  }
  const img = document.createElement("img");
  Object.assign(img, { src: image, alt, width: 1200, height: 900, loading: "lazy", decoding: "async" });
  img.className = "sector-card-media";
  return img;
}

function createCard(sector) {
  const item = document.createElement("li");
  const link = document.createElement("a");
  link.className = "sector-card";
  link.href = sector.href;

  const label = document.createElement("span");
  label.className = "sector-card-label";
  label.textContent = sector.label;

  const bar = document.createElement("span");
  bar.className = "sector-card-bar";
  bar.append(label);
  bar.insertAdjacentHTML(
    "beforeend",
    `<span class="sector-card-arrow" aria-hidden="true"><svg viewBox="0 0 256 256"><path d="${ARROW_PATH}" /></svg></span>`,
  );

  link.append(createMedia(sector), bar);
  item.append(link);
  return item;
}

export function initialiseSectors() {
  const section = document.querySelector("[data-sectors]");
  const list = section?.querySelector("[data-sectors-list]");
  if (!list) return;
  list.replaceChildren(...SECTORS.map(createCard));

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  section.classList.add("is-armed");
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    section.classList.remove("is-armed");
    observer.disconnect();
  }, { threshold: 0.2 });
  observer.observe(section);
}
