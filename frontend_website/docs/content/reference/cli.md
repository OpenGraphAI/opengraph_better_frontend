# CLI command reference

Each package installs its own command. Run any of them with `--help` to see the options in your installed version.

| Command | `opengraph-image` | `opengraph-text` | `opengraph-table` |
| --- | --- | --- | --- |
| `build` | Yes | Yes | Yes |
| `summary` | Yes | Yes | Yes |
| `query` | Yes | Yes | Yes |
| `visualize` | Yes | From source only | No |
| `ingest` | No | No | Yes |

`build`, `query`, and `ingest` call the Anthropic API and need `ANTHROPIC_API_KEY`.

## `opengraph-image`

### `build`

```bash
opengraph-image build ./photos
```

Reads every image directly inside the folder, then writes `graph.json` and `graph.html` to `./photos/opengraph-out/`. Running it again reprocesses every image and replaces the graph.

### `summary`

```bash
opengraph-image summary ./photos
```

Prints graph statistics as JSON. Takes the source folder, not the graph file.

### `visualize`

```bash
opengraph-image visualize ./photos
```

Rebuilds `graph.html` from an existing `graph.json` without calling the API.

### `query`

```bash
opengraph-image query "Which photos show a person near water?" \
  --graph ./photos/opengraph-out/graph.json
```

`--graph` defaults to `./opengraph-out/graph.json` in the current folder.

## `opengraph-text`

```bash
opengraph-text build ./reports
opengraph-text summary ./reports
opengraph-text query "Which companies does Acme collaborate with?" \
  --graph ./reports/opengraph-out/graph.json
```

The arguments match `opengraph-image`. Version 0.1.0 on PyPI writes `graph.json` only. The version on the main branch also writes `graph.html` and adds `opengraph-text visualize ./reports`.

## `opengraph-table`

The preview commands differ slightly: `summary` and `query` take the path to `graph.json`, and the question is an option.

```bash
opengraph-table build ./tables
opengraph-table summary ./tables/opengraph-out/graph.json
opengraph-table query ./tables/opengraph-out/graph.json \
  --question "Which suppliers renew this year?"
```

| Option | Command | What it does |
| --- | --- | --- |
| `--output` | `build` | Path prefix for the graph file. Defaults to `<folder>/opengraph-out/graph` |
| `--question`, `-q` | `query` | The question to ask. Required |
| `--graph`, `-g` | `ingest` | The existing `graph.json` to add to. Required |

### `ingest`

Adds a folder of new tables to an existing graph:

```bash
opengraph-table ingest ./tables-october \
  --graph ./tables/opengraph-out/graph.json
```

## Move to an agent workflow

To let an agent choose and run these operations for you, [connect the MCP server](../getting-started/claude-mcp.md).
