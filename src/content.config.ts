import { SocialLinks } from "@fujocoded/zod-transform-socials/zod4";
import { defineCollection } from "astro:content";
import { docsLoader } from "@astrojs/starlight/loaders";
import { docsSchema } from "@astrojs/starlight/schema";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const mods = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/mods/" }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      avatar: image(),
      links: SocialLinks,
    }),
});

const docs = defineCollection({
  loader: docsLoader(),
  schema: docsSchema(),
});

export const collections = {
  docs,
  mods,
};
