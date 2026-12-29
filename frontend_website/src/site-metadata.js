/* The host that serves every page. The bare domain only forwards its root, so
   canonical links, the sitemap, and social images must all use www. */
export const siteUrl = "https://www.opengraphai.io";

export const docsPages = [
  { slug: "introduction", path: "/docs/", source: "README.md", title: "Documentation: Knowledge Graphs for AI Agents", description: "Learn how to turn images, documents, and tables into knowledge graphs that AI agents can query over MCP or a CLI, with every answer traced to its source." },
  { slug: "getting-started/quickstart", path: "/docs/getting-started/quickstart/", source: "getting-started/quickstart.md", title: "Build a Knowledge Graph from Images: Quickstart", description: "Install OpenGraph Image with pip, build a knowledge graph from a folder of images, explore it in your browser, and ask your first question in five steps." },
  { slug: "getting-started/text-quickstart", path: "/docs/getting-started/text-quickstart/", source: "getting-started/text-quickstart.md", title: "Build a Knowledge Graph from PDFs and Text: Quickstart", description: "Turn a folder of PDFs, Markdown, and text files into a knowledge graph with OpenGraph Text, then ask questions across all of them from the command line." },
  { slug: "getting-started/claude-mcp", path: "/docs/getting-started/claude-mcp/", source: "getting-started/claude-mcp.md", title: "Connect Claude and Cursor with MCP", description: "Add a knowledge graph MCP server to Claude Code, Claude Desktop, or Cursor. Copy the setup commands, pass your API key, and query graphs from your agent." },
  { slug: "concepts/context-graphs", path: "/docs/concepts/context-graphs/", source: "concepts/context-graphs.md", title: "Context Graphs: Entities, Relationships & Evidence", description: "What a context graph is, how it compares with vector search and RAG, and how nodes, typed edges, and source files let AI agents answer multi-step questions." },
  { slug: "opengraph-image/overview", path: "/docs/opengraph-image/overview/", source: "opengraph-image/README.md", title: "OpenGraph Image: Image to Knowledge Graph", description: "How OpenGraph Image turns photos into a knowledge graph of objects, scenes, attributes, text, and spatial relationships, plus its interfaces and limits." },
  { slug: "opengraph-text/overview", path: "/docs/opengraph-text/overview/", source: "opengraph-text/README.md", title: "OpenGraph Text: Document Knowledge Graphs", description: "How OpenGraph Text extracts entities, topics, claims, and typed relations from .txt, .md, and PDF files, merges them across documents, and what its limits are." },
  { slug: "opengraph-table/overview", path: "/docs/opengraph-table/overview/", source: "opengraph-table/README.md", title: "OpenGraph Table: Install, Commands, and Limits", description: "Preview: OpenGraph Table merges CSV, TSV, and Excel files into one knowledge graph of entities, metrics, and relationships. Install, commands, and limits." },
  { slug: "reference/mcp-tools", path: "/docs/reference/mcp-tools/", source: "reference/mcp-tools.md", title: "MCP Tools Reference", description: "Every MCP tool in OpenGraph Image, Text, and Table: inputs, results, and which ones call the Anthropic API. Build, query, and inspect knowledge graphs." },
  { slug: "reference/cli", path: "/docs/reference/cli/", source: "reference/cli.md", title: "CLI Command Reference", description: "Commands and options for opengraph-image, opengraph-text, and opengraph-table: build, summary, query, visualize, and ingest, with copy-ready examples." },
  { slug: "reference/graph-format", path: "/docs/reference/graph-format/", source: "reference/graph-format.md", title: "Graph Format: graph.json Nodes and Edges", description: "The structure of graph.json: node types, edge relations, and fields for image, text, and table knowledge graphs, with a Python example using NetworkX." },
  { slug: "reference/troubleshooting", path: "/docs/reference/troubleshooting/", source: "reference/troubleshooting.md", title: "Troubleshooting", description: "Fix common OpenGraph AI errors: missing API keys, ignored .env files, graph not found, empty PDF graphs, and MCP servers that will not connect." },
];

const repoUrl = "https://github.com/OpenGraphAI/opengraph-ai";

/* The live Robot Scene Memory gallery: an interactive graph that needs no install or API key. */
export const playgroundUrl = "https://opengraphai.github.io/opengraph-samples-robot-scene-memory/";

/* Markdown-backed marketing pages. Body copy lives in content/<source>; the
   fields here feed the page header, navigation, footer, sitemap, and meta tags. */
export const productPages = [
  {
    path: "/products/opengraph-image/",
    source: "products/opengraph-image.md",
    navLabel: "OpenGraph Image",
    navBlurb: "Image folders into scene graphs",
    title: "OpenGraph Image: Image Knowledge Graphs for AI Agents",
    description: "Turn a folder of images into a knowledge graph of objects, scenes, attributes, OCR text, and relationships that Claude and other MCP agents can query.",
    lede: "Point it at a folder of images. Get back a graph of what is in them, how those things relate, and which file says so.",
    facts: [{ label: "v0.1.2 on PyPI", href: "https://pypi.org/project/opengraph-image/0.1.2/" }, "Python 3.11+", "Apache-2.0", "6 MCP tools"],
    primaryCta: { label: "Read the quickstart", href: "/docs/getting-started/quickstart/" },
    secondaryCta: { label: "View on GitHub", href: `${repoUrl}/tree/main/opengraph-image` },
    film: { name: "opengraph-image", label: "Film: three kitchen photos are dealt into a window, OpenGraph Image boxes the tablet, mouse and fruit basket in one of them and links them into a graph, then Claude Code asks which photo shows a mouse next to a tablet and the answer, kitchen-01.jpg, lights up." },
    specimen: {
      commands: ["opengraph-image build ./photos"],
      inputs: ["kitchen-01.jpg", "kitchen-02.jpg", "desk-03.png"],
      edges: [
        ["mug", "on_top_of", "table", "0.94"],
        ["mug", "has_attribute", "material: ceramic", "0.88"],
        ["kitchen-01.jpg", "in_scene", "indoor_residential", "0.97"],
        ["desk-03.png", "has_text", "\"Q3 PLAN\"", "0.81"],
      ],
      output: "photos/opengraph-out/graph.json",
    },
    related: ["/use-cases/image-video-search/", "/use-cases/robotics/"],
  },
  {
    path: "/products/opengraph-text/",
    source: "products/opengraph-text.md",
    navLabel: "OpenGraph Text",
    navBlurb: "Documents into entity and claim graphs",
    title: "OpenGraph Text: Document Knowledge Graphs for AI Agents",
    description: "Turn folders of .txt, .md, and PDF documents into a knowledge graph of entities, topics, claims, and typed relations that agents can query over MCP.",
    lede: "Turn a folder of notes, reports, and PDFs into entities, topics, and claims, each linked back to the document that states it.",
    facts: [{ label: "v0.1.0 on PyPI", href: "https://pypi.org/project/opengraph-text/0.1.0/" }, "Python 3.11+", "Apache-2.0", "5 MCP tools"],
    primaryCta: { label: "Install from PyPI", href: "https://pypi.org/project/opengraph-text/0.1.0/" },
    secondaryCta: { label: "View on GitHub", href: `${repoUrl}/tree/main/opengraph-text` },
    // Inputs are the package's own test documents (opengraph-text/tests/
    // sample_documents); each edge restates a sentence in them.
    film: { name: "opengraph-text", label: "Film: three documents arrive, a sentence in doc_anthropic.md is highlighted and its names become linked graph nodes, then Claude Code asks who founded Anthropic and the answer cites doc_anthropic.md, which lights up." },
    specimen: {
      commands: ["opengraph-text build ./sample_documents"],
      inputs: ["doc_anthropic.md", "doc_openai.md", "doc_competition.md"],
      edges: [
        ["doc_anthropic.md", "states", "\"Anthropic was founded by Dario Amodei and Daniela Amodei in 2021.\""],
        ["Dario Amodei", "founded", "Anthropic"],
        ["Sam Altman", "works_at", "OpenAI"],
        ["Anthropic", "competitor_of", "OpenAI"],
      ],
      output: "sample_documents/opengraph-out/graph.json",
    },
    related: ["/use-cases/research/", "/use-cases/multimodal-agents/"],
  },
  {
    path: "/products/opengraph-table/",
    source: "products/opengraph-table.md",
    navLabel: "OpenGraph Table",
    navBlurb: "Spreadsheets into one entity graph",
    badge: "Preview",
    title: "OpenGraph Table: CSV and Excel Knowledge Graphs",
    description: "Preview: turn CSV, TSV, and Excel files into one knowledge graph of entities, metrics, and relationships that AI agents can query over MCP or a CLI.",
    lede: "Merge spreadsheets and CSVs into one graph of the companies, products, and figures they share, with the source files recorded alongside.",
    facts: ["Preview · not yet on PyPI", "Python 3.11+", "5 MCP tools"],
    primaryCta: { label: "View on GitHub", href: `${repoUrl}/tree/main/opengraph-table` },
    secondaryCta: { label: "Talk to us", href: "/#about" },
    film: { name: "opengraph-table", label: "Film: two spreadsheets open side by side, the Acme Robotics rows in both merge into one graph node with its part and cost, then Claude Code asks which supplier costs the most, answers Acme Robotics at 412,000, and both files the graph was built from light up." },
    specimen: {
      commands: ["opengraph-table build ./tables"],
      inputs: ["suppliers.xlsx", "q3-costs.csv", "renewals.tsv"],
      edges: [
        ["suppliers.xlsx", "contains_entity", "Acme Robotics"],
        ["suppliers.xlsx", "contains_column", "renewal_date"],
        ["q3-costs.csv", "contains_metric", "total_cost"],
        ["Acme Robotics", "supplies", "drive units", "0.89"],
      ],
      output: "tables/opengraph-out/graph.json",
    },
    related: ["/use-cases/research/", "/use-cases/multimodal-agents/"],
  },
];

export const useCasePages = [
  {
    path: "/use-cases/robotics/",
    source: "use-cases/robotics.md",
    navLabel: "Robotics",
    navBlurb: "Connect objects, locations, and tasks",
    title: "Robot Scene Memory with Knowledge Graphs",
    description: "Give robots and embodied agents a queryable scene memory: build a knowledge graph of objects and spatial relations from robot camera frames with OpenGraph AI.",
    lede: "Turn robot camera frames into a scene memory an agent can query: what was seen, where it sat, and which observation shows it.",
    primaryCta: { label: "Open the live sample", href: playgroundUrl },
    secondaryCta: { label: "OpenGraph Image", href: "/products/opengraph-image/" },
    film: { name: "robotics", label: "Film: three robot camera frames of a kitchen sink slide in, the steel bowl, white bowl and sink in the middle frame become a graph, then Claude Code asks which frames show the steel bowl in the sink and the two matching frames light up." },
    specimen: {
      commands: ["opengraph-image build ./episode-07"],
      inputs: ["ep07_step-000.jpg", "ep07_step-015.jpg", "ep07_step-030.jpg"],
      edges: [
        ["steel bowl", "inside", "sink", "0.91"],
        ["steel bowl", "next_to", "white bowl", "0.87"],
        ["cutting board", "inside", "sink", "0.84"],
        ["ep07_step-015.jpg", "in_scene", "indoor_residential", "0.95"],
      ],
      output: "episode-07/opengraph-out/graph.json",
    },
    related: ["/products/opengraph-image/", "/use-cases/multimodal-agents/"],
  },
  {
    path: "/use-cases/image-video-search/",
    source: "use-cases/image-video-search.md",
    navLabel: "Image & video search",
    navBlurb: "Find visual relationships",
    title: "Relationship-Aware Image and Video Search",
    description: "Search images and video frames by relationship, not keyword. OpenGraph AI builds a knowledge graph of objects, scenes, and spatial relations for agents to query.",
    lede: "Search a photo library or video frames for how things relate, not just which tags they carry, and get the matching files back.",
    primaryCta: { label: "Read the quickstart", href: "/docs/getting-started/quickstart/" },
    secondaryCta: { label: "OpenGraph Image", href: "/products/opengraph-image/" },
    film: { name: "image-video-search", label: "Film: a strip of video frames and photos loads, the person and yellow umbrella in one frame become a graph, then Claude Code asks which frames show a person holding an umbrella and the three matching frames light up." },
    specimen: {
      commands: ["opengraph-image build ./frames"],
      inputs: ["t00041.jpg", "t00042.jpg", "street-14.jpg"],
      edges: [
        ["person", "holding", "umbrella", "0.93"],
        ["bicycle", "in_front_of", "building", "0.88"],
        ["street-14.jpg", "has_text", "\"EXIT\"", "0.86"],
        ["street-14.jpg", "in_scene", "outdoor", "0.98"],
      ],
      output: "frames/opengraph-out/graph.json",
    },
    related: ["/products/opengraph-image/", "/use-cases/robotics/"],
  },
  {
    path: "/use-cases/multimodal-agents/",
    source: "use-cases/multimodal-agents.md",
    navLabel: "Multimodal AI agents",
    navBlurb: "Reason across every source",
    title: "Knowledge Graphs for Multimodal AI Agents",
    description: "Give one AI agent graph access to images, documents, and tables at once. Run the OpenGraph MCP servers side by side and let the agent reason across them.",
    lede: "Give one agent structured access to your images, documents, and tables, and let it cite the source behind each step.",
    primaryCta: { label: "Connect Claude with MCP", href: "/docs/getting-started/claude-mcp/" },
    secondaryCta: { label: "View on GitHub", href: repoUrl },
    film: { name: "multimodal-agents", label: "Film: a site report spreadsheet, a maintenance manual and a roof photo each get evidence marked, then Claude Code queries the table, text and image servers in turn, each source lighting up as it is called, and answers with a citation for every step." },
    specimen: {
      commands: ["claude mcp add opengraph-table -- opengraph-table-mcp", "claude mcp add opengraph-text -- opengraph-text-mcp", "claude mcp add opengraph-image -- opengraph-image-mcp"],
      inputs: ["site-reports.xlsx", "maintenance-manual.pdf", "site-photos/"],
      edges: [
        ["site-reports.xlsx", "contains_entity", "Site 14"],
        ["maintenance-manual.pdf", "states", "\"Replace missing shingles within 48 hours.\"", "0.90"],
        ["missing shingles", "next_to", "lifted shingle", "0.81"],
      ],
      output: "One graph per server, one agent across them",
    },
    related: ["/products/opengraph-image/", "/products/opengraph-text/", "/products/opengraph-table/"],
  },
  {
    path: "/use-cases/research/",
    source: "use-cases/research.md",
    navLabel: "Research",
    navBlurb: "Connect papers, figures, and data",
    title: "Knowledge Graphs for Research Literature and Data",
    description: "Map a research corpus into a knowledge graph: claims from papers, entities from figures, and values from data tables, each traced back to its source file.",
    lede: "Map papers, figures, and data tables into one place where every claim and value points back to the file it came from.",
    primaryCta: { label: "OpenGraph Text", href: "/products/opengraph-text/" },
    secondaryCta: { label: "Talk to us", href: "/#about" },
    film: { name: "research", label: "Film: three papers arrive and a highlighter marks the dropout-rate claim in each, the claims gather around one topic node, then Claude Code lists every claim with its paper and the three papers light up." },
    specimen: {
      commands: ["opengraph-text build ./papers"],
      inputs: ["smith-2024.pdf", "lee-2025.pdf", "review-notes.md"],
      edges: [
        ["lee-2025.pdf", "states", "\"Dropout fell to 8% with weekly check-ins.\"", "0.87"],
        ["Vision Lab", "collaborates_with", "Robotics Group", "0.84"],
        ["Ana Lee", "works_at", "Vision Lab", "0.93"],
        ["smith-2024.pdf", "about_topic", "sample size", "0.89"],
      ],
      output: "papers/opengraph-out/graph.json",
    },
    related: ["/products/opengraph-text/", "/products/opengraph-table/"],
  },
];

export const contentPages = [
  ...productPages.map((page) => ({ ...page, section: "Products" })),
  ...useCasePages.map((page) => ({ ...page, section: "Use cases" })),
];

const toNavItem = ({ path, navLabel, navBlurb, badge }) => ({ href: path, label: navLabel, blurb: navBlurb, badge });

/* One definition renders the navbar and footer on the home page and every content page. */
export const siteNavigation = [
  { label: "Products", items: productPages.map(toNavItem) },
  { label: "Use Cases", items: useCasePages.map(toNavItem) },
  {
    label: "Resources",
    alignRight: true,
    items: [
      { href: "/docs/", label: "Documentation", blurb: "Guides and API reference", newTab: true },
      { href: repoUrl, label: "GitHub", blurb: "Source, issues, and releases", newTab: true },
      { href: "/#faq", label: "FAQ", blurb: "Data, pricing, and setup questions" },
      { href: "/#about", label: "About", blurb: "Why we're building OpenGraph" },
    ],
  },
];

export const sitePaths = ["/", ...contentPages.map((page) => page.path), ...docsPages.map((page) => page.path)];

export function contentSchema(page, heading) {
  const canonical = `${siteUrl}${page.path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", name: heading, headline: heading, description: page.description, url: canonical, inLanguage: "en", publisher: { "@id": `${siteUrl}/#organization` } },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
        { "@type": "ListItem", position: 2, name: heading, item: canonical },
      ] },
    ],
  };
}

export function docsSchema(page, heading) {
  const canonical = `${siteUrl}${page.path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "TechArticle", headline: heading, description: page.description, url: canonical, inLanguage: "en", publisher: { "@id": `${siteUrl}/#organization` } },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
        { "@type": "ListItem", position: 2, name: "Documentation", item: `${siteUrl}/docs/` },
        ...(page.path === "/docs/" ? [] : [{ "@type": "ListItem", position: 3, name: heading, item: canonical }]),
      ] },
    ],
  };
}
