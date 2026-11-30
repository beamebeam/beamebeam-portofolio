import { z } from "zod";
import raw from "../../content/about.json";

const aboutSchema = z.object({
  summary: z.string().min(1),
  experience: z.array(
    z.object({
      role: z.string(),
      org: z.string(),
      period: z.string(),
      points: z.array(z.string()).default([]),
    }),
  ),
  skills: z.array(z.string()),
  education: z.array(
    z.object({ school: z.string(), degree: z.string(), period: z.string() }),
  ),
});

export type About = z.infer<typeof aboutSchema>;

// Melempar galat bila bentuk data salah.
export function parseAbout(input: unknown): About {
  return aboutSchema.parse(input);
}

export const about: About = parseAbout(raw);
