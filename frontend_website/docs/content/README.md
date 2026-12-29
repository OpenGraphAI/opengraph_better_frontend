# OpenGraph AI documentation

## Build context your agents can traverse

OpenGraph AI turns images, documents, and tables into **queryable knowledge graphs**. Each graph records entities and the relationships between them, so an AI agent can follow connections across several steps. Image and document graphs also link every node to the files it came from.

Each data type has its own Python package. All of them offer the same three things: a CLI, an MCP server for agents, and a plain `graph.json` file.

| Package | Reads | Status | Install |
| --- | --- | --- | --- |
| [OpenGraph Image](opengraph-image/README.md) | `.jpg`, `.jpeg`, `.png`, `.webp`, `.gif` | 0.1.2 on PyPI | `pip install opengraph-image` |
| [OpenGraph Text](opengraph-text/README.md) | `.txt`, `.md`, `.pdf` | 0.1.0 on PyPI | `pip install opengraph-text` |
| [OpenGraph Table](opengraph-table/README.md) | `.csv`, `.tsv`, `.xlsx`, `.xls` | Preview | From source |

All packages need Python 3.11 or newer and an Anthropic API key.

## Get started

| Goal | Documentation |
| --- | --- |
| Build a graph from a folder of images | [Image quickstart](getting-started/quickstart.md) |
| Build a graph from documents and PDFs | [Text quickstart](getting-started/text-quickstart.md) |
| Give Claude or Cursor access to your graphs | [Connect an agent with MCP](getting-started/claude-mcp.md) |
| Understand entities, relationships, and evidence | [Context graphs](concepts/context-graphs.md) |
| Load `graph.json` in your own code | [Graph format](reference/graph-format.md) |
| Fix an error | [Troubleshooting](reference/troubleshooting.md) |

## Core workflow

```text
your files → extraction → entities + relationships → graph.json
                                                      ↓
                                    CLI / MCP → answer with sources
```

1. **Build** a graph from a folder of files.
2. **Inspect** the extracted entities and relationships.
3. **Query** the graph from the CLI or an MCP-compatible agent.
4. **Trace** results back to the files behind them.

## What runs where

Building and querying call Claude through the Anthropic API, so the content being processed is sent there and billed to your key. The graph is written to an `opengraph-out/` folder next to your files. Summaries, listings, and entity lookups read that local file and make no API calls.

## Project status

The packages are alpha software, released under the Apache-2.0 license. Commands and the graph format may change between releases. Audio support is in early development and can't be used yet.

> **Not the Open Graph protocol.** OpenGraph AI is unrelated to the `og:` meta tags used for link previews, and to the `opengraph` package on PyPI. Install the package names listed above.

---

**Next:** [Build your first image graph →](getting-started/quickstart.md)
