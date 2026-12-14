import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

const local = z.object({ en: z.string(), es: z.string() });
const media = z.object({ src: z.string(), poster: z.string().optional(), alt: local });
const projects = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    period: z.string(),
    priority: z.number(),
    tech: z.array(z.string()),
    group: z.enum(["games", "systems", "graphics", "software"]),
    context: local,
    summary: local,
    cover: media,
    gallery: z.array(media),
    links: z.array(z.object({ label: local, href: z.string() })),
    story: z.array(z.object({ heading: local, text: local })),
  }),
});
export const collections = { projects };
