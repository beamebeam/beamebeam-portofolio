import { z } from "zod";

export const CATEGORY_VALUES = ["UI/UX", "Graphic"] as const;

// `image` adalah helper dari Astro (schema: ({ image }) => ...), dipakai
// supaya gambar di frontmatter ikut dioptimasi.
export const projectSchema = ({ image }: { image: () => z.ZodTypeAny }) =>
  z.object({
    title: z.string().min(1),
    category: z.enum(CATEGORY_VALUES),
    year: z.number().int(),
    role: z.string().min(1),
    tools: z.array(z.string()).default([]),
    order: z.number().default(0),
    links: z
      .array(z.object({ label: z.string().min(1), url: z.string().url() }))
      .default([]),
    images: z
      .array(z.object({ src: image(), alt: z.string().min(1) }))
      .min(1, "Setiap project butuh minimal 1 gambar")
      .max(3, "Maksimal 3 gambar per project"),
  });
