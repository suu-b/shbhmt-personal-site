import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { articleSchema, projectSchema, poemSchema, bookSchema } from '@preface/shared';

export const collections = {
    articles: defineCollection({
        loader: glob({ pattern: '**/[^_]*.md', base: "./src/content/articles" }),
        schema: articleSchema,
    }),
    giants: defineCollection({
        loader: file('./src/content/giants.json'),
    }),
    projects: defineCollection({
        loader: glob({ pattern: '**/[^_]*.md', base: "./src/content/projects" }),
        schema: projectSchema,
    }),
    poems: defineCollection({
        loader: file('./src/content/poems.json', {
            parser: (text) =>
                JSON.parse(text).map((entry: Record<string, unknown>, index: number) => ({
                    id: String(entry.id ?? index + 1),
                    ...entry,
                })),
        }),
        schema: poemSchema,
    }),
    books: defineCollection({
        loader: file('./src/content/books.json', {
            parser: (text) =>
                JSON.parse(text).map((entry: Record<string, unknown>, index: number) => ({
                    id: String(entry.id ?? index + 1),
                    ...entry,
                })),
        }),
        schema: bookSchema,
    }),
};
