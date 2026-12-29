# Connect Claude and other agents with MCP

Each OpenGraph package includes an MCP server, so an agent can build, inspect, and query graphs for you. The servers run locally over stdio and work with any MCP client that can start a local command.

## Before you begin

Install the package you want to use and set `ANTHROPIC_API_KEY`, as shown in the [Image quickstart](quickstart.md) or [Text quickstart](text-quickstart.md). The server needs its own key because building and querying call the Anthropic API directly.

| Package | MCP server command |
| --- | --- |
| OpenGraph Image | `opengraph-image-mcp` |
| OpenGraph Text | `opengraph-text-mcp` |
| OpenGraph Table (preview) | `opengraph-table-mcp` |

## Claude Code

Register the server and pass it your key:

```bash
claude mcp add opengraph-image \
  -e ANTHROPIC_API_KEY="$ANTHROPIC_API_KEY" \
  -- opengraph-image-mcp
```

Confirm the connection:

```bash
claude mcp list
```

You should see `opengraph-image` reported as connected. By default the server is registered for the current project only. Add `--scope user` to use it in every project.

> **Keep credentials local.** This saves the key in your Claude Code configuration as plain text. Don't combine it with `--scope project`, which writes to a file meant to be committed.

## Claude Desktop

Open **Settings → Developer → Edit Config** and add the server to `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "opengraph-image": {
      "command": "/absolute/path/to/.venv/bin/opengraph-image-mcp",
      "env": {
        "ANTHROPIC_API_KEY": "your_anthropic_api_key_here"
      }
    }
  }
}
```

Desktop apps don't see your activated virtual environment, so use the full path. Find it with `which opengraph-image-mcp`. Restart Claude Desktop after saving.

## Cursor

Add the same `mcpServers` block to `~/.cursor/mcp.json`, or to `.cursor/mcp.json` inside one project. Keep the project file out of version control if it contains your key.

## Use several graphs together

Register more than one server and the agent can combine them, for example matching a photo to the report that describes it:

```bash
claude mcp add opengraph-text \
  -e ANTHROPIC_API_KEY="$ANTHROPIC_API_KEY" \
  -- opengraph-text-mcp
```

Each server keeps its own graph. The agent links the answers; the graphs themselves are not merged.

## Try a graph task

Tell the agent which folder to use and what you want to know:

> Build a knowledge graph from the images in `./photos` and tell me which ones contain deciduous trees.

More prompts to try:

- “Query the graph: which images show a dog near a body of water?”
- “List every image in this graph.”
- “Show the entities and relationships extracted from `park-03.jpg`.”
- “Which reports in `./reports` mention Acme, and what do they claim?”

## How the server finds a graph

Tools that read a graph accept a `graph_path`. It can be:

- a folder, such as `./photos`, which resolves to `./photos/opengraph-out/graph.json`
- a direct path to a `.json` file
- empty, which resolves to `./opengraph-out/graph.json` in the server's working directory

> **Tip:** Name the folder in your first prompt. It removes ambiguity when a workspace has more than one graph. In desktop apps, use absolute paths.

## Next steps

- [See every tool and its inputs](../reference/mcp-tools.md)
- [Fix connection and key problems](../reference/troubleshooting.md)
