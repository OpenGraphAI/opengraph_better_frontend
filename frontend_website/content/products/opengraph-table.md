# OpenGraph Table

The same supplier, product, or cost often appears in several spreadsheets under slightly different headings. OpenGraph Table reads CSV, TSV, and Excel files together and links what they share in one graph.

## What goes in, what comes out
### Tables in. One graph out.

It turns a folder of tables into entities, metrics, and the relationships between them, then writes a single `graph.json` for agents and code.

```visual:terminal
$ opengraph-table build ./tables
tables/opengraph-out/graph.json
```

## A map, not a copy
### The entities and figures that matter.

The graph favors named entities, summary metrics, and key relationships over one node per row. The files and sheets it was built from are recorded alongside, so you know which tables to check an answer against.

```visual:chips
source
*entity
relationship
metric
```

## Many tables, one graph
### "Acme" in two sheets is one node.

Entities deduplicate by name and type, and next month's export appends without a rebuild.

```visual:terminal
$ opengraph-table ingest ./tables-october \
    --graph ./tables/opengraph-out/graph.json
```

## For your agent
### Five MCP tools, one for pasted tables.

Build, query, and list sources from Claude or any MCP client. When someone drops a CSV into a conversation, `build_graph_from_content` builds a graph from it without first saving the CSV to a folder.

```visual:exchange
you: Here is our Q3 cost export. Which supplier costs the most?
-> build_graph_from_content([q3-costs.csv], "./q3/graph.json")
-> query_graph("Which supplier costs the most?", "./q3/graph.json")
agent: Acme Robotics has the highest total cost.
```

## Good to know

> **Preview.** OpenGraph Table is not on PyPI yet and its interfaces may change before the first release. Install it from source to try it today.

> **Table content leaves your machine during a build.** Extraction calls the Anthropic API.

> **Folder builds read a preview of each table.** The column names and first five rows of each sheet are used. Tables pasted into a conversation are read in full.

> **Deduplication is heuristic.** It works on names and types, so review merged entities before relying on them for financial or compliance work.

- **No images of tables yet.** Export to CSV first.
- **Preview interfaces.** Command and tool signatures still differ slightly from OpenGraph Image and OpenGraph Text.

[Every limit, with details](/docs/opengraph-table/overview/). Have a table-heavy workload? [Get in touch](/#about) and tell us what your data looks like.

## Go deeper
- [OpenGraph Table overview](/docs/opengraph-table/overview/) — Merging, tools, install from source, and limits
- [Connect Claude with MCP](/docs/getting-started/claude-mcp/) — Add an MCP server to Claude Code or Claude Desktop
- [Context graphs](/docs/concepts/context-graphs/) — Entities, relationships, and evidence paths
