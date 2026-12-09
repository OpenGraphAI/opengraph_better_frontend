// Phosphor (regular) icons, inlined as SVG. Markup asks for an icon with
// <i data-icon="name">; renderIcons() swaps each one for its SVG and keeps the
// placeholder's attributes, so selectors such as [data-assistant-context-icon]
// still match the rendered icon.
import arrowCounterClockwise from "@phosphor-icons/core/regular/arrow-counter-clockwise.svg?raw";
import arrowLeft from "@phosphor-icons/core/regular/arrow-left.svg?raw";
import arrowRight from "@phosphor-icons/core/regular/arrow-right.svg?raw";
import arrowSquareOut from "@phosphor-icons/core/regular/arrow-square-out.svg?raw";
import arrowUp from "@phosphor-icons/core/regular/arrow-up.svg?raw";
import arrowUpRight from "@phosphor-icons/core/regular/arrow-up-right.svg?raw";
import bookOpen from "@phosphor-icons/core/regular/book-open.svg?raw";
import check from "@phosphor-icons/core/regular/check.svg?raw";
import code from "@phosphor-icons/core/regular/code.svg?raw";
import copy from "@phosphor-icons/core/regular/copy.svg?raw";
import fileCode from "@phosphor-icons/core/regular/file-code.svg?raw";
import fileText from "@phosphor-icons/core/regular/file-text.svg?raw";
import gitFork from "@phosphor-icons/core/regular/git-fork.svg?raw";
import graph from "@phosphor-icons/core/regular/graph.svg?raw";
import image from "@phosphor-icons/core/regular/image.svg?raw";
import lightning from "@phosphor-icons/core/regular/lightning.svg?raw";
import list from "@phosphor-icons/core/regular/list.svg?raw";
import magnifyingGlass from "@phosphor-icons/core/regular/magnifying-glass.svg?raw";
import moon from "@phosphor-icons/core/regular/moon.svg?raw";
import notePencil from "@phosphor-icons/core/regular/note-pencil.svg?raw";
import paperPlaneRight from "@phosphor-icons/core/regular/paper-plane-right.svg?raw";
import plug from "@phosphor-icons/core/regular/plug.svg?raw";
import sparkle from "@phosphor-icons/core/regular/sparkle.svg?raw";
import sun from "@phosphor-icons/core/regular/sun.svg?raw";
import table from "@phosphor-icons/core/regular/table.svg?raw";
import terminalWindow from "@phosphor-icons/core/regular/terminal-window.svg?raw";
import warningCircle from "@phosphor-icons/core/regular/warning-circle.svg?raw";
import wrench from "@phosphor-icons/core/regular/wrench.svg?raw";
import x from "@phosphor-icons/core/regular/x.svg?raw";

const icons = {
  "arrow-counter-clockwise": arrowCounterClockwise,
  "arrow-left": arrowLeft,
  "arrow-right": arrowRight,
  "arrow-square-out": arrowSquareOut,
  "arrow-up": arrowUp,
  "arrow-up-right": arrowUpRight,
  "book-open": bookOpen,
  check,
  code,
  copy,
  "file-code": fileCode,
  "file-text": fileText,
  "git-fork": gitFork,
  graph,
  image,
  lightning,
  list,
  "magnifying-glass": magnifyingGlass,
  moon,
  "note-pencil": notePencil,
  "paper-plane-right": paperPlaneRight,
  plug,
  sparkle,
  sun,
  table,
  "terminal-window": terminalWindow,
  "warning-circle": warningCircle,
  wrench,
  x,
};

const template = document.createElement("template");

/** Replace every `<i data-icon="name">` under `root` with its inline SVG. */
export function renderIcons(root = document) {
  root.querySelectorAll("i[data-icon]").forEach((placeholder) => {
    const name = placeholder.dataset.icon;
    const markup = icons[name];
    if (!markup) {
      console.warn(`Unknown icon "${name}"`);
      return;
    }
    template.innerHTML = markup;
    const svg = template.content.firstElementChild;
    for (const { name: attribute, value } of placeholder.attributes) {
      if (attribute === "class") svg.classList.add(...placeholder.classList);
      else svg.setAttribute(attribute, value);
    }
    svg.classList.add("icon", `icon-${name}`);
    placeholder.replaceWith(svg);
  });
}
