# Text quickstart

Turn a folder of notes, Markdown files, and PDFs into a knowledge graph, then ask questions across all of them.

You need Python 3.11 or newer and an [Anthropic API key](https://console.anthropic.com/).

## 1. Install the package

```bash
python -m venv .venv
source .venv/bin/activate
pip install opengraph-text
```

## 2. Set your API key

```bash
export ANTHROPIC_API_KEY=your_anthropic_api_key_here
```

## 3. Build the graph

Point the CLI at a folder of `.txt`, `.md`, or `.pdf` files:

```bash
opengraph-text build ./reports
```

Only files directly inside the folder are read, not those in subfolders. The graph is written to `./reports/opengraph-out/graph.json`.

> **Two limits to know first.** Only the first 10,000 words of each document are read, so split longer files. PDFs need a text layer, so run OCR on scans before building.

## 4. Inspect the result

```bash
opengraph-text summary ./reports
```

This prints node and edge counts by type, the most connected entities, and the documents in the graph.

## 5. Ask a question

```bash
opengraph-text query "Which companies does Acme collaborate with?" \
  --graph ./reports/opengraph-out/graph.json
```

## Try it with sample documents

The repository includes a small set of documents about AI companies:

```bash
git clone https://github.com/OpenGraphAI/opengraph-ai.git
cd opengraph-ai/opengraph-text/tests
opengraph-text build ./sample_documents
opengraph-text query "Who founded Anthropic?" \
  --graph ./sample_documents/opengraph-out/graph.json
```

## What next?

- [Connect the graph to Claude or Cursor](claude-mcp.md)
- [See what gets extracted from a document](../opengraph-text/README.md)
- [Load the graph in your own code](../reference/graph-format.md)
