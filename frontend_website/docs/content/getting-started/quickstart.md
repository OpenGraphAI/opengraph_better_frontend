# Image quickstart

Build a knowledge graph from a folder of images, inspect the result, and ask your first question.

You need Python 3.11 or newer and an [Anthropic API key](https://console.anthropic.com/).

## 1. Install the package

```bash
python -m venv .venv
source .venv/bin/activate
pip install opengraph-image
```

On Windows, activate the environment with `.venv\Scripts\activate`.

## 2. Set your API key

```bash
export ANTHROPIC_API_KEY=your_anthropic_api_key_here
```

> **Set the key in your shell.** The `opengraph-image` command from PyPI does not read a `.env` file in your project. See [Troubleshooting](../reference/troubleshooting.md) for how `.env` files behave.

## 3. Build the graph

Point the CLI at a folder of `.jpg`, `.jpeg`, `.png`, `.webp`, or `.gif` files:

```bash
opengraph-image build ./photos
```

Only files directly inside the folder are read, not those in subfolders. Each image is one call to Claude, so start with a handful. The build writes two files:

```text
photos/opengraph-out/
├─ graph.json    the graph, for agents and code
└─ graph.html    an interactive view, for you
```

Open `graph.html` in a browser to explore what was extracted.

## 4. Inspect the result

```bash
opengraph-image summary ./photos
```

This prints node and edge counts by type, the most connected nodes, and the images in the graph. It reads the local file and makes no API calls.

## 5. Ask a question

```bash
opengraph-image query "Which photos show a person near a bicycle?" \
  --graph ./photos/opengraph-out/graph.json
```

Claude answers by looking things up in the graph and names the image files it relied on.

## No images to hand?

The repository includes four sample photos:

```bash
git clone https://github.com/OpenGraphAI/opengraph-ai.git
opengraph-image build ./opengraph-ai/opengraph-image/tests/sample_images/test_photos
```

You can also explore a finished graph without installing anything in the [Robot Scene Memory sample](https://opengraphai.github.io/opengraph-samples-robot-scene-memory/).

## What next?

- [Connect the graph to Claude or Cursor](claude-mcp.md)
- [Build a graph from documents](text-quickstart.md)
- [See what gets extracted from an image](../opengraph-image/README.md)
- [Review the CLI commands](../reference/cli.md)
