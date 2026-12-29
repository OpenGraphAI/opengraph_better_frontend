import { contentPages, docsPages, siteUrl } from "../src/site-metadata.js";

const link = ({ path, title, description }) => `- [${title}](${siteUrl}${path}): ${description}`;

/** Plain-text site index for AI assistants (https://llmstxt.org). */
export const renderLlmsText = () => `# OpenGraph AI

> Open-source Python packages that turn images, documents, and tables into knowledge graphs that AI agents can query over MCP or a CLI, with answers traced to source files. Not related to the Open Graph protocol (og: meta tags).

## Documentation

${docsPages.map(link).join("\n")}

## Products and use cases

${contentPages.map(link).join("\n")}

## Source

- [GitHub repository](https://github.com/OpenGraphAI/opengraph-ai): Source code, issues, and releases
`;
