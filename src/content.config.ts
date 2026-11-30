import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { projectSchema } from "./lib/project-schema";

// Satu folder per project: content/projects/<slug>/index.md
// Slug (URL) = nama folder.
const projects = defineCollection({
  loader: glob({
    pattern: "*/index.md",
    base: "./content/projects",
    generateId: ({ entry }) => entry.split("/")[0],
  }),
  schema: ({ image }) => projectSchema({ image }),
});

export const collections = { projects };
