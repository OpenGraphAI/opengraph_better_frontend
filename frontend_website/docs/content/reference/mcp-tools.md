# MCP tools reference

Every tool in the OpenGraph Image, Text, and Table MCP servers, with its inputs and results. To register a server, see [Connect an agent with MCP](../getting-started/claude-mcp.md).

## Shared behavior

- **`graph_path` is optional.** Pass a folder, a `.json` file, or nothing. A folder resolves to `<folder>/opengraph-out/graph.json`, and an empty value to `./opengraph-out/graph.json`.
- **Results are JSON strings.** Failures return `{"status": "error", "message": "..."}`.
- **Only build and query tools call the Anthropic API.** The others read the local graph file.

## OpenGraph Image

| Tool | Inputs | What it does | Calls Claude |
| --- | --- | --- | --- |
| `build_graph` | `folder_path` | Builds a graph from every image in a folder | Yes |
| `query_graph` | `question`, `graph_path` | Answers a natural-language question from the graph | Yes |
| `get_image_entities` | `image_filename`, `graph_path` | Returns every node and edge connected to one image | No |
| `list_images` | `graph_path` | Lists the images in the graph | No |
| `graph_summary` | `graph_path` | Returns node and edge counts and the most connected nodes | No |
| `build_graph_html` | `graph_path` | Writes an interactive `graph.html` next to `graph.json` | No |
| `get_provenance` | `node_id`, `graph_path` | Returns the source images recorded for one node | No |

> **`get_provenance` is not on PyPI yet.** Version 0.1.2 has the first six tools. Install from source to use the seventh today.

### `build_graph`

```text
build_graph(folder_path="./photos")
```

Returns the `graph_path`, a summary, and the `html_path` of the interactive view. Running it again reprocesses every image and replaces the graph.

### `query_graph`

```text
query_graph(
  question="Which images show a dog near water?",
  graph_path="./photos"
)
```

Returns a written `summary`, the `matched_node_ids`, the `matched_subgraph` behind the answer, and the lookups used to reach it.

### `get_image_entities`

```text
get_image_entities(
  image_filename="park-03.jpg",
  graph_path="./photos"
)
```

Use a filename exactly as `list_images` returns it.

> **On version 0.1.2, pass the image ID instead.** The PyPI release doesn't accept filenames here and returns “No node found”. The ID is the filename without its extension, in lowercase, with spaces and hyphens replaced by underscores: `park-03.jpg` becomes `park_03`.

### `get_provenance`

```text
get_provenance(
  node_id="park_03__dog_1",
  graph_path="./photos"
)
```

Takes an exact node ID, such as one from `matched_node_ids`. Returns each source image with its filename, path, and direct edges to the node.

## OpenGraph Text

| Tool | Inputs | What it does | Calls Claude |
| --- | --- | --- | --- |
| `build_graph` | `folder_path` | Builds a graph from every `.txt`, `.md`, and `.pdf` file in a folder | Yes |
| `query_graph` | `question`, `graph_path` | Answers a natural-language question from the graph | Yes |
| `get_document_entities` | `document_filename`, `graph_path` | Returns every node and edge connected to one document | No |
| `list_documents` | `graph_path` | Lists the documents in the graph | No |
| `graph_summary` | `graph_path` | Returns node and edge counts and the most connected nodes | No |
| `build_graph_html` | `graph_path` | Writes an interactive `graph.html` next to `graph.json` | No |

> **`build_graph_html` is not on PyPI yet for Text.** Version 0.1.0 has the first five tools. Install from source to use the sixth today.

## OpenGraph Table

OpenGraph Table is in preview and installs [from source](../opengraph-table/README.md).

| Tool | Inputs | What it does | Calls Claude |
| --- | --- | --- | --- |
| `build_graph` | `folder_path`, `output_prefix` | Builds one graph from every table file in a folder | Yes |
| `build_graph_from_content` | `tables`, `output_path` | Builds a graph from CSV or TSV text passed in the call | Yes |
| `query_graph` | `question`, `graph_path` | Answers a natural-language question from the graph | Yes |
| `graph_summary` | `graph_path` | Returns node and edge counts by type | No |
| `list_sources` | `graph_path` | Lists the files and sheets recorded in the graph | No |

`build_graph_from_content` takes a list of `{"filename", "content"}` objects. Set `output_path` to save the graph for later queries. Without it, the graph is returned in the response and not saved.

> **Agent pattern:** Summarize first, query second, then inspect individual sources when an answer needs checking.
