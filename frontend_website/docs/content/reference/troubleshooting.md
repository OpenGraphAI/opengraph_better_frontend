# Troubleshooting

Fixes for the errors you are most likely to meet when building, querying, or connecting a graph.

## The API key is missing or rejected

Building and querying need `ANTHROPIC_API_KEY`. The simplest fix is to set it in the shell that runs the command:

```bash
export ANTHROPIC_API_KEY=your_anthropic_api_key_here
```

If the error appears only through an agent, the MCP server doesn't have the key. Pass it when you [register the server](../getting-started/claude-mcp.md).

## My `.env` file is ignored, or overrides my key

Support for `.env` files varies, so setting the key in your shell is the most predictable option.

| What you run | Where it looks for `.env` |
| --- | --- |
| `opengraph-image` | The root of an `opengraph-ai` source checkout only |
| `opengraph-image-mcp`, `opengraph-text`, `opengraph-text-mcp` | The folder where the package is installed, then each folder above it |
| `opengraph-table-mcp` | The root of an `opengraph-ai` source checkout only |
| `opengraph-table` | Nowhere |

If your `.venv` is inside your project, the second row includes the project folder.

When a `.env` file is found, its values replace the ones from your shell or MCP configuration. If a key you just changed is still rejected, look for an old `.env` file.

## “Graph not found”

The message shows the path that was checked. Either the folder hasn't been built yet, or the command is looking in the wrong place:

- `opengraph-image summary` and `opengraph-text summary` take the **source folder**, such as `./photos`.
- `query --graph` takes the **graph file**, such as `./photos/opengraph-out/graph.json`.
- `opengraph-table summary` and `opengraph-table query` both take the graph file.

## “No image files found”, or no documents found

Only files directly inside the folder are read. Move files out of subfolders and check the extension:

| Package | Extensions |
| --- | --- |
| OpenGraph Image | `.jpg`, `.jpeg`, `.png`, `.webp`, `.gif` |
| OpenGraph Text | `.txt`, `.md`, `.pdf` |
| OpenGraph Table | `.csv`, `.tsv`, `.xlsx`, `.xls` |

Reading `.xls` files also needs `pip install xlrd`. HEIC photos from an iPhone need converting to JPEG first.

## A PDF produces an empty or thin graph

The PDF is probably a scan with no text layer. If you can't select text in a PDF viewer, run OCR on the file and build again.

## Facts from the end of a long document are missing

OpenGraph Text reads the first 10,000 words of each document and prints a warning when it cuts one short. Split longer documents into separate files in the same folder.

## The answer says it ran out of tool calls

You may see “Unable to fully answer within the tool-call budget” or a similar message. The question took too many lookups. Ask something narrower, or split it into steps. Naming a specific entity or file usually helps.

## “No node found” from `get_image_entities`

Version 0.1.2 of OpenGraph Image needs the image ID, not the filename: `park_03` instead of `park-03.jpg`. See [MCP tools](mcp-tools.md).

## “No module named 'PIL'” from OpenGraph Table

Run `pip install pillow` in the same environment. The package needs it but doesn't install it yet.

## The MCP server doesn't connect

1. Run `which opengraph-image-mcp`. If nothing is printed, the package isn't installed in the active environment.
2. Use that full path as the command. Desktop apps don't see your activated virtual environment.
3. Restart the client, then check `claude mcp list`.

## `graph.html` opens blank

The page loads its graph library from a public CDN, so it needs an internet connection the first time you open it.

## Still stuck?

Open an issue on [GitHub](https://github.com/OpenGraphAI/opengraph-ai/issues) with the command, the full error, and your package version from `pip show opengraph-image`. You can also ask on [Discord](https://discord.gg/PGFqf5amy6). Remove API keys before posting.
