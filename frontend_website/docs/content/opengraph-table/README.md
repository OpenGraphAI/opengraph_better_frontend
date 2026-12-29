# OpenGraph Table

> **Preview.** OpenGraph Table is not on PyPI yet and its interfaces may change before the first release. Install it from source to try it today.

`opengraph-table` reads CSV, TSV, and Excel files and turns them into one graph of the entities, metrics, and relationships they describe.

## What goes in, what comes out

Point the build at a folder of tables. All of them are sent to Claude together, so overlapping concepts can be joined in one pass.

```text
tables/
├─ suppliers.xlsx
├─ q3-costs.csv
└─ renewals.tsv
        ↓  opengraph-table build ./tables
tables/opengraph-out/
└─ graph.json
```

The graph is a concise summary, not a copy of your data. It favors named entities, key metrics, and the most important relationships over one node per row. `graph.json` also records the source files and sheets, and counts by type. See [Graph format](../reference/graph-format.md).

## Many tables, one graph

- **Entities deduplicate** by name and type. The highest-confidence version is kept and its duplicates' edges move to it, so "Acme" in the supplier sheet and "Acme" in the cost export become one node.
- **New data appends.** Add next month's export to an existing graph:

```bash
opengraph-table ingest ./tables-october \
  --graph ./tables/opengraph-out/graph.json
```

Running `build` again on the same folder also adds to the existing graph. Delete `opengraph-out/graph.json` first if you want a clean rebuild.

## MCP tools

| Tool | What it does |
| --- | --- |
| `build_graph(folder_path)` | Builds a merged graph from every table file in a folder |
| `build_graph_from_content(tables)` | Builds a graph from CSV or TSV text pasted into the chat |
| `query_graph(question, graph_path)` | Answers a natural-language question from the graph |
| `graph_summary(graph_path)` | Returns node, edge, and type counts |
| `list_sources(graph_path)` | Lists the files and sheets behind the graph |

`build_graph_from_content` is useful when someone drops a CSV into a conversation: the agent can build a graph from it without saving the file to a folder first.

## Install and run

```bash
git clone https://github.com/OpenGraphAI/opengraph-ai.git
cd opengraph-ai/opengraph-table
pip install -e . pillow
export ANTHROPIC_API_KEY=your_anthropic_api_key_here
```

`pillow` is listed separately because the package needs it but doesn't install it yet.

Then build and query. `summary` and `query` take the path to `graph.json` directly:

```bash
opengraph-table build ./tables
opengraph-table summary ./tables/opengraph-out/graph.json
opengraph-table query ./tables/opengraph-out/graph.json \
  --question "Which suppliers appear in both the contract list and the cost export?"
```

For agents, register the MCP server:

```bash
claude mcp add opengraph-table \
  -e ANTHROPIC_API_KEY="$ANTHROPIC_API_KEY" \
  -- opengraph-table-mcp
```

## Limits worth knowing

- **Folder builds read a preview of each table.** `build` and `ingest` send the column names, the row count, and the first five rows of each file or sheet. Facts that appear only in later rows won't be in the graph. `build_graph_from_content` sends the full text you pass it.
- **Sources are recorded for the graph as a whole.** It lists the files and sheets it was built from, but doesn't reliably link each value to its file or cell. Check important figures in the original table.
- **Older `.xls` files need one more package.** Run `pip install xlrd`, or save the file as `.xlsx`.
- **Images of tables aren't accepted by the CLI or MCP server yet.** Export the table to CSV first.
- **Table content leaves your machine during a build.** Extraction calls the Anthropic API.
- **Deduplication is heuristic.** Review merged entities before relying on them for financial or compliance work.
- **Preview interfaces.** Commands and tool signatures differ slightly from OpenGraph Image and OpenGraph Text.
