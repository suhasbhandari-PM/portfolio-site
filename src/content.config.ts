import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

const link = z.object({ label: z.string(), url: z.string().url() });

const projects = defineCollection({
  loader: file('src/data/projects.yaml'),
  schema: z.object({
    title: z.string(),
    tagline: z.string().max(95),
    // flagship: the three AI systems; built: other hands-on builds; led: team-led products; pilot: not live
    group: z.enum(['flagship', 'built', 'led', 'pilot']),
    // name of a line icon in components/Icon.astro that depicts the work
    icon: z.string(),
    order: z.number(),
    // 1-5, how hard it was to build (not impact). Drives ordering and the complexity meter.
    complexity: z.number().int().min(1).max(5),
    role: z.string(),
    status: z.enum(['Live', 'In daily use', 'Pilot', 'Built, not live']),
    org: z.string(),
    summary: z.string(),
    metrics: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
    flow: z.array(z.string()).default([]),
    parts: z.array(z.object({ name: z.string(), detail: z.string(), status: z.string().optional() })).default([]),
    decisions: z.array(z.string()).default([]),
    stack: z.array(z.string()).default([]),
    links: z.array(link).default([]),
    // master resume section this entry was checked against
    source: z.string(),
  }),
});

export const collections = { projects };
