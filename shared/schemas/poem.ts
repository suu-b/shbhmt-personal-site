import { z } from 'zod';

export const poemSchema = z.object({
    title: z.string().min(1, "Title is required"),
    author: z.string().min(1, "Author is required"),
    link: z.string().url("Link is required"),
});
