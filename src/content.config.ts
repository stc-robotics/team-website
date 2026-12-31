import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const seasons = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/data/seasons" }),
    schema: z.object({
        title: z.string(),
        year: z.number(),
        summary: z.string(),
        sponsors: z.array(z.object({
            name: z.string(),
            logo: z.string(),
        })),
        timeline: z.array(z.object({
            date: z.string(),
            type: z.string(),
            description: z.string().optional(),
        })),
        quotes: z.array(z.object({
            author: z.string(),
            text: z.string(),
        })),
        videos: z.array(z.object({
           title: z.string(),
           youtubeId: z.string(), 
        }))
    })
})

export const collections = { seasons };