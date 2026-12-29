# Graph format

Every build writes a plain `graph.json` that you can load in your own code. This page describes what is in it.

> **The format may change.** The packages are alpha software. Pin the version you build with if other code depends on the file.

## Structure

OpenGraph Image and OpenGraph Text save a directed graph in [NetworkX node-link format](https://networkx.org/documentation/stable/reference/readwrite/json_graph.html). It has a list of nodes and a list of edges:

```json
{
  "directed": true,
  "multigraph": true,
  "graph": {},
  "nodes": [
    {
      "id": "park_03__dog_1",
      "type": "object",
      "label": "dog",
      "confidence": 0.94,
      "bounding_box": [0.31, 0.42, 0.2, 0.27],
      "seen_in": ["park_03"]
    }
  ],
  "edges": [
    {
      "source": "park_03",
      "target": "park_03__dog_1",
      "relation": "contains",
      "confidence": 0.94,
      "key": 0
    }
  ]
}
```

`seen_in` lists the ID of every source file a node was found in. When nodes from several files are merged, the list grows. File IDs come from the filename: `park-03.jpg` becomes `park_03`.

## Load it in Python

```python
import json
import networkx as nx

with open("photos/opengraph-out/graph.json") as f:
    graph = nx.node_link_graph(json.load(f), edges="edges")

for node_id, node in graph.nodes(data=True):
    if node["type"] == "object" and len(node["seen_in"]) > 1:
        print(node["label"], node["seen_in"])
```

## Image graphs

| Node `type` | Main fields |
| --- | --- |
| `image` | `path`, `width`, `height`, `format` |
| `object` | `label`, `bounding_box`, `confidence` |
| `scene` | `label`, `confidence` |
| `attribute` | `key`, `value`, `confidence` |
| `text_span` | `text`, `confidence` |

| Edge `relation` | Connects |
| --- | --- |
| `contains` | Image to object |
| `in_scene` | Image to scene |
| `has_attribute` | Image or object to attribute |
| `has_text` | Image to text span |
| `next_to`, `on_top_of`, `inside`, `behind`, `in_front_of`, `holding`, `wearing` | Object to object |

Bounding boxes are `[x, y, width, height]`, each a fraction of the image size between 0 and 1. The value is `null` when no box was extracted.

## Text graphs

| Node `type` | Main fields |
| --- | --- |
| `document` | `path`, `format`, `word_count` |
| `entity` | `label`, `entity_type`, `confidence` |
| `topic` | `label`, `confidence` |
| `attribute` | `key`, `value`, `confidence` |
| `claim` | `text`, `confidence` |

| Edge `relation` | Connects |
| --- | --- |
| `contains` | Document to entity |
| `about_topic` | Document to topic |
| `has_attribute` | Document or entity to attribute |
| `states` | Document to claim |
| `works_at`, `founded`, `invested_in`, `acquired`, `located_in`, `part_of`, `competitor_of`, `collaborates_with`, `mentions` | Entity to entity |

## Table graphs

OpenGraph Table wraps the graph in an object with three keys:

| Key | What it holds |
| --- | --- |
| `graph` | The nodes and edges, in node-link format |
| `sources` | The files and sheets the graph was built from |
| `metadata` | Counts by node type and relation, plus the most connected nodes |

Unlike the other two packages, node types and relation names are chosen by the model for each build, so don't rely on a fixed set.
