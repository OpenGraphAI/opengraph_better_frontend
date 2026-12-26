import { animate, stagger } from "animejs";
import Lenis from "lenis";
import "./tailwind.css";
import "lenis/dist/lenis.css";
import "./styles.css";
import "./bento.css";
import "./bento-demos.css";
import "./bento-scenes.css";
import "./sectors.css";
import { initialiseSectors } from "./sectors.js";
import { initialiseMorphicNavbar } from "./site-nav.js";
import { initialiseFooterPixels } from "./footer-pixels.js";
import { initialiseHeroEarth } from "./hero-earth/index.js";
import { initialiseAboutGraph } from "./about-graph/index.js";
import { initialiseConfidenceThreshold, initialiseEvidenceTrace, initialiseProvenanceInspector, initialiseShots } from "./bento.js";

const lenis = new Lenis({
  autoRaf: true,
  lerp: 0.09,
  smoothWheel: true,
  wheelMultiplier: 0.95,
  touchMultiplier: 1.0,
});

const SCROLL_DRIFT_TOLERANCE_PX = 6;

function smoothScrollToElement(target, options = {}) {
  if (!target) return Promise.resolve(false);

  const navigation = document.querySelector(".morphic-navbar");
  const offset = options.offset ?? Math.max((navigation?.offsetHeight || 52) + 28, 76);

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    lenis.scrollTo(target, { offset: -offset, immediate: true });
    return Promise.resolve(true);
  }

  const glide = () => new Promise((resolve) => {
    lenis.scrollTo(target, {
      offset: -offset,
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      onComplete: () => resolve(true),
    });
  });

  // Lazy demos above the target can grow or shrink while the page glides past
  // them, leaving Lenis aimed at a stale position. Snap to the settled spot.
  return glide().then(() => {
    const drift = target.getBoundingClientRect().top - offset;
    if (Math.abs(drift) > SCROLL_DRIFT_TOLERANCE_PX) lenis.scrollTo(target, { offset: -offset, immediate: true });
    return true;
  });
}

function initialiseToTopButton() {
  const button = document.querySelector("[data-to-top]");
  const hero = document.querySelector("#home");
  if (!button || !hero) return;

  let threshold = 520;
  const updateThreshold = () => {
    threshold = Math.max(hero.offsetHeight * 0.72, 520);
  };
  updateThreshold();
  window.addEventListener("resize", updateThreshold, { passive: true });

  const updateVisibility = (scrollY) => {
    const scroll = typeof scrollY === "number" ? scrollY : (lenis.scroll || window.scrollY);
    button.classList.toggle("is-visible", scroll > threshold);
  };

  lenis.on("scroll", ({ scroll }) => {
    updateVisibility(scroll);
  });

  button.addEventListener("click", () => {
    smoothScrollToElement(hero, { offset: 0 }).then((completed) => {
      if (completed) history.pushState(null, "", "#home");
    });
  });

  updateVisibility();
}

// Sweeps the marker under each device name once the card is mostly on screen.
function initialiseMachinesHighlight() {
  const card = document.querySelector("[data-machines]");
  if (!card || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  card.classList.add("is-armed");
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    card.classList.remove("is-armed");
    observer.disconnect();
  }, { threshold: 0.5 });
  observer.observe(card);
}

function initialiseOffscreenMotion() {
  const regions = document.querySelectorAll("main > section, footer");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => entry.target.classList.toggle("is-offscreen-motion", !entry.isIntersecting));
  }, { rootMargin: "180px 0px" });
  regions.forEach((region) => observer.observe(region));
}

function initialiseLazyDemos() {
  document.querySelectorAll("iframe[data-lazy-demo]").forEach((iframe) => {
    let visible = false;
    const sync = () => {
      if (!iframe.hasAttribute("src")) return;
      iframe.contentWindow?.postMessage({ type: "opengraph-demo-visibility", visible: visible && !document.hidden }, location.origin);
    };
    iframe.addEventListener("load", sync);
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.25;
      if (visible && !iframe.hasAttribute("src")) iframe.src = iframe.dataset.src;
      sync();
    }, { threshold: [0, 0.25] }).observe(iframe);
    document.addEventListener("visibilitychange", sync);
  });
}

// A link such as /#faq-does-my-data-leave-my-machine opens that answer, not just the section.
function initialiseFaqDeepLinks() {
  const itemFromHash = () => {
    const id = decodeURIComponent(location.hash.slice(1));
    const item = id ? document.getElementById(id) : null;
    return item instanceof HTMLDetailsElement && item.classList.contains("faq-item") ? item : null;
  };

  const openFromHash = () => {
    const item = itemFromHash();
    if (!item) return;
    item.open = true;
    smoothScrollToElement(item);
  };

  window.addEventListener("hashchange", openFromHash);

  // On first load, open right away but scroll only once fonts and media above
  // have settled; scrolling earlier lands short as the layout grows.
  const initial = itemFromHash();
  if (!initial) return;
  initial.open = true;
  const settled = document.readyState === "complete" ? Promise.resolve() : new Promise((resolve) => window.addEventListener("load", resolve, { once: true }));
  settled.then(() => document.fonts.ready).then(() => smoothScrollToElement(initial));
}

function initialiseTerminalDemo() {
  const terminal = document.querySelector("[data-terminal-demo]");
  const transcript = terminal?.querySelector("[data-terminal-transcript]");
  const title = terminal?.querySelector(".terminal-title");
  const heading = terminal?.querySelector("[data-terminal-heading]");
  const description = terminal?.querySelector("[data-terminal-description]");
  const code = terminal?.querySelector("[data-terminal-code]");
  const copyButton = terminal?.querySelector("[data-terminal-copy]");
  const copyLabel = copyButton?.querySelector("span");
  const modeButtons = [...(terminal?.querySelectorAll("[data-terminal-mode]") || [])];
  if (!terminal || !transcript || !code) return;

  // Approved interface copy and command blocks live in one map so updates do
  // not require changes to the terminal renderer.
  const sequences = {
    cli: {
      label: "CLI",
      title: "opengraph-image — CLI",
      language: "shell",
      description: "Build, inspect, and query a graph from your terminal. Good for scripts, CI, and a first look at your data.",
      code: `# Install, then set ANTHROPIC_API_KEY
pip install opengraph-image

# Build a graph from a folder of images
opengraph-image build ./photos

# Inspect it, then ask a question
opengraph-image summary ./photos
opengraph-image query "Which photos show a mug on a table?" \\
  --graph ./photos/opengraph-out/graph.json`,
    },
    mcp: {
      label: "MCP Server",
      title: "opengraph — MCP",
      language: "shell",
      description: "Register each server once. Claude Code, Claude Desktop, Cursor, or any MCP client picks the right tools on its own.",
      code: `pip install opengraph-image opengraph-text

# One server per data type
claude mcp add opengraph-image -- opengraph-image-mcp
claude mcp add opengraph-text -- opengraph-text-mcp

# Then ask in plain language:
#   Build a graph from ./photos and list every
#   photo that shows a mug on top of a table.`,
    },
    python: {
      label: "Python",
      title: "graph.json — Python",
      language: "python",
      description: "Every build writes graph.json in NetworkX node-link format. Load it and walk the edges in your own code.",
      code: `import json
import networkx as nx

with open("photos/opengraph-out/graph.json") as f:
    g = nx.node_link_graph(json.load(f), directed=True, multigraph=True)

# Walk every on_top_of relation and where each object was seen
for src, dst, edge in g.edges(data=True):
    if edge["relation"] == "on_top_of":
        obj, base = g.nodes[src], g.nodes[dst]
        print(obj["label"], "on", base["label"], obj["seen_in"])`,
    },
  };

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let activeRun = 0;
  let activeCode = sequences.cli.code;
  let activeLabel = sequences.cli.label;
  let copyResetTimer = 0;
  let hasEntered = false;

  const tokenPatterns = {
    shell: /(#[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|--?[\w-]+|\b(?:pip|claude|opengraph-(?:image|text|table)(?:-mcp)?)\b|\b(?:install|build|summary|query|mcp|add)\b)/g,
    python: /(#[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b(?:import|as|with|for|in|if|and)\b|\b(?:print|open)\b|\b(?:json|nx)\b)/g,
  };

  const syntaxClass = (token, language) => {
    if (token.startsWith("#")) return "syntax-comment";
    if (/^['"]/.test(token)) return "syntax-string";
    if (language === "shell" && /^--?/.test(token)) return "syntax-option";
    if (language === "python" && /^(import|as|with|for|in|if|and)$/.test(token)) return "syntax-keyword";
    if (/^(pip|claude|opengraph-[\w-]+|print|open)$/.test(token)) return "syntax-executable";
    return "syntax-command";
  };

  const buildCodeLine = (value, language) => {
    const line = document.createElement("span");
    line.className = "terminal-code-line";
    if (!value) {
      line.innerHTML = "&nbsp;";
      return line;
    }

    let cursor = 0;
    value.replace(tokenPatterns[language] || tokenPatterns.shell, (token, _capture, offset) => {
      if (offset > cursor) line.append(document.createTextNode(value.slice(cursor, offset)));
      const part = document.createElement("span");
      part.className = syntaxClass(token, language);
      part.textContent = token;
      line.append(part);
      cursor = offset + token.length;
      return token;
    });
    if (cursor < value.length) line.append(document.createTextNode(value.slice(cursor)));
    return line;
  };

  const setActiveMode = (mode) => {
    modeButtons.forEach((button) => {
      const active = button.dataset.terminalMode === mode;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-selected", String(active));
      button.tabIndex = active ? 0 : -1;
    });
  };

  const setCopyState = (state = "idle") => {
    if (!copyButton || !copyLabel) return;
    const feedback = state === "copied" ? "Copied" : state === "error" ? "Copy unavailable" : "Copy";
    copyButton.dataset.state = state;
    copyLabel.textContent = feedback;
    copyButton.title = feedback;
    copyButton.setAttribute(
      "aria-label",
      state === "copied"
        ? `${activeLabel} code copied`
        : state === "error"
          ? `${activeLabel} code could not be copied`
          : `Copy ${activeLabel} code`,
    );
  };

  const copyToClipboard = async (value) => {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(value);
      return;
    }

    const fallback = document.createElement("textarea");
    fallback.value = value;
    fallback.setAttribute("readonly", "");
    fallback.style.position = "fixed";
    fallback.style.opacity = "0";
    document.body.append(fallback);
    fallback.select();
    const copied = document.execCommand("copy");
    fallback.remove();
    if (!copied) throw new Error("Clipboard copy failed");
  };

  const run = (mode = "cli") => {
    const session = sequences[mode] || sequences.cli;
    const runId = ++activeRun;
    setActiveMode(mode);
    terminal.dataset.mode = mode;
    if (title) title.textContent = session.title;
    if (heading) heading.textContent = session.label;
    if (description) description.textContent = session.description;
    activeCode = session.code;
    activeLabel = session.label;
    window.clearTimeout(copyResetTimer);
    setCopyState();
    code.replaceChildren(...session.code.split("\n").map((line) => buildCodeLine(line, session.language)));
    transcript.scrollTop = 0;

    if (reducedMotion || runId !== activeRun) return;
    animate([heading, description].filter(Boolean), {
      opacity: [0, 1],
      translateY: [8, 0],
      duration: 360,
      delay: stagger(70),
      ease: "outQuad",
    });
    animate(code.querySelectorAll(".terminal-code-line"), {
      opacity: [0, 1],
      translateX: [-8, 0],
      duration: 300,
      delay: stagger(38),
      ease: "outQuad",
    });
  };

  modeButtons.forEach((button, index) => {
    button.addEventListener("click", () => run(button.dataset.terminalMode));
    button.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault();
      const direction = event.key === "ArrowRight" ? 1 : -1;
      const next = modeButtons[(index + direction + modeButtons.length) % modeButtons.length];
      next.focus();
      run(next.dataset.terminalMode);
    });
  });

  copyButton?.addEventListener("click", async () => {
    window.clearTimeout(copyResetTimer);
    try {
      await copyToClipboard(activeCode);
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }
    copyResetTimer = window.setTimeout(() => setCopyState(), 1800);
  });

  const observer = new IntersectionObserver((entries) => {
    if (!entries[0]?.isIntersecting) return;
    if (!hasEntered) {
      hasEntered = true;
      run("cli");
    }
    observer.disconnect();
  }, { threshold: 0.28 });

  observer.observe(terminal);
}

// A horizontal drag of at least this many pixels counts as a swipe.
const USE_CASE_SWIPE_PX = 48;

// Use-case carousel. Readers move between slides with the arrow buttons, the
// arrow keys while a button has focus, or a swipe; nothing advances on its own,
// so nobody waits for a timer.
function initialiseUseCaseCarousel() {
  const carousel = document.querySelector("[data-use-case-carousel]");
  const stage = carousel?.querySelector("[data-use-case-stage]");
  if (!carousel || !stage) return;

  const slides = [...carousel.querySelectorAll("[data-use-case-slide]")];
  if (!slides.length) return;
  const controls = carousel.querySelector(".use-case-controls");
  const current = carousel.querySelector("[data-use-case-current]");
  const total = carousel.querySelector("[data-use-case-total]");
  const status = carousel.querySelector("[data-use-case-status]");
  let activeIndex = 0;

  const showSlide = (index, { announce = true } = {}) => {
    activeIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      const active = slideIndex === activeIndex;
      slide.classList.toggle("is-active", active);
      slide.setAttribute("aria-hidden", String(!active));
      slide.inert = !active;
    });
    if (current) current.textContent = String(activeIndex + 1);
    // Each slide's label already reads "2 of 4: Image and Video Search".
    if (announce && status) status.textContent = slides[activeIndex].getAttribute("aria-label") || "";
  };

  carousel.querySelector("[data-use-case-prev]")?.addEventListener("click", () => showSlide(activeIndex - 1));
  carousel.querySelector("[data-use-case-next]")?.addEventListener("click", () => showSlide(activeIndex + 1));

  // Only the controls take arrow keys, so focus never sits inside a slide as it hides.
  controls?.addEventListener("keydown", (event) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!step || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    showSlide(activeIndex + step);
  });

  // Touch and pen swipes turn the slide; vertical drags still scroll the page.
  let swipeStart = null;
  stage.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse" || !event.isPrimary) return;
    swipeStart = { x: event.clientX, y: event.clientY };
  });
  stage.addEventListener("pointerup", (event) => {
    if (!swipeStart) return;
    const dx = event.clientX - swipeStart.x;
    const dy = event.clientY - swipeStart.y;
    swipeStart = null;
    if (Math.abs(dx) < USE_CASE_SWIPE_PX || Math.abs(dx) <= Math.abs(dy)) return;
    showSlide(activeIndex + (dx < 0 ? 1 : -1));
  });
  stage.addEventListener("pointercancel", () => {
    swipeStart = null;
  });

  if (total) total.textContent = String(slides.length);
  showSlide(0, { announce: false });
}

// The address the project README publishes for contact.
const CONTACT_ADDRESS = "team@opengraphai.io";

// There is no backend in this repo. The form's mailto action alone is
// unreliable across browsers, so build the draft ourselves and hand it to the
// user's mail client. The plain action stays as the no-JS fallback.
function initialiseContactForm() {
  const form = document.querySelector("[data-contact-form]");
  const status = document.querySelector("[data-contact-status]");
  if (!form) return;

  const button = form.querySelector("[data-send-button]");
  let resetTimer = 0;

  const setState = (state) => {
    if (button) button.dataset.state = state;
  };

  form.addEventListener("submit", (event) => {
    if (!form.reportValidity()) return;
    event.preventDefault();
    if (button?.dataset.state === "loading") return;

    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const building = String(data.get("building") ?? "").trim();

    const subject = `Design partner enquiry — ${name || "OpenGraph AI"}`;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      "",
      "What we're building:",
      building || "(not provided)",
    ].join("\n");

    // The spinner covers the real handoff to the mail client, not invented
    // server latency - success means the draft genuinely opened.
    window.clearTimeout(resetTimer);
    setState("loading");
    if (status) status.textContent = "OPENING YOUR MAIL APP…";

    window.location.href =
      `mailto:${CONTACT_ADDRESS}?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    window.setTimeout(() => {
      setState("success");
      if (status) status.textContent = "SEND IT FROM YOUR MAIL APP TO REACH US.";
      resetTimer = window.setTimeout(() => {
        setState("idle");
        if (status) status.textContent = "";
      }, 4000);
    }, 650);
  });
}

initialiseContactForm();
initialiseMorphicNavbar({ scrollToTarget: smoothScrollToElement });
initialiseOffscreenMotion();
initialiseToTopButton();
initialiseHeroEarth();
initialiseMachinesHighlight();
initialiseLazyDemos();
initialiseUseCaseCarousel();
initialiseShots();
initialiseEvidenceTrace();
initialiseConfidenceThreshold();
initialiseProvenanceInspector();
initialiseSectors();
initialiseTerminalDemo();
initialiseFaqDeepLinks();
initialiseFooterPixels();
initialiseAboutGraph();
