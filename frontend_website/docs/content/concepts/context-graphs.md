# Context graphs

A context graph stores not only what a source mentions, but also **how those things relate** and **where the evidence came from**.

## The three core parts

| Part | What it represents | Example |
| --- | --- | --- |
| Node | An extracted thing or concept | `dog`, `bench`, `outdoor` |
| Edge | A typed relationship between nodes | `dog` → `next_to` → `bench` |
| Source evidence | The file that supports the extraction | `park-03.jpg` |

That structure lets an agent traverse a relationship such as “dog next to a bench” instead of relying only on whether a caption happens to contain the same words. Most nodes and edges also carry a confidence score between 0 and 1.

## Graph retrieval and vector retrieval

These approaches solve different parts of retrieval and can be used together.

| Vector retrieval | Graph retrieval |
| --- | --- |
| Finds semantically similar content | Follows explicit relationships |
| Returns passages or chunks | Returns connected entities and paths |
| Strong for fuzzy topical recall | Strong for multi-hop and entity-centric questions |
| Provenance depends on the chunk metadata | Evidence can remain attached to graph relationships |

OpenGraph AI does not require graphs to replace vector search. A useful agent can retrieve broadly with embeddings, then use graph structure to resolve relationships and preserve an auditable evidence path.

## What each source type contributes

| Source | Nodes | Example relationship |
| --- | --- | --- |
| [Images](../opengraph-image/README.md) | Objects, scenes, attributes, text in the image | `mug` → `on_top_of` → `table` |
| [Documents](../opengraph-text/README.md) | Entities, topics, attributes, claims | `Dana Ruiz` → `works_at` → `Acme Robotics` |
| [Tables](../opengraph-table/README.md) (preview) | Entities and metrics | `Acme Robotics` → `supplies` → `drive units` |

Image and document graphs use a fixed set of relationship names, so the same connection is spelled the same way in every file. The full lists are in [Graph format](../reference/graph-format.md).

## Merging across files

After extraction, matching nodes from different files become one node. A `bicycle` found in three photos is a single node whose `seen_in` list names all three. That turns "which photos show a bicycle?" into one lookup.

Merging is by label, so it groups things that share a name rather than proving they are the same thing. Claims from documents are never merged, which keeps disagreements between sources visible.

## Why this matters for agents

An agent often needs to answer a question whose evidence is spread across several facts. A graph makes those dependencies explicit, enabling the agent to:

1. Start from a relevant entity.
2. Follow relationships to nearby evidence.
3. Compare or combine multiple paths.
4. Return an answer with the supporting source attached.

---

**Next:** [See how OpenGraph Image applies this model →](../opengraph-image/README.md)
