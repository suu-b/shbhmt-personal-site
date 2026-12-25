import { z } from 'zod';

export const bookSchema = z.object({
    book: z.string().min(1, "Book title is required"),
    date: z.coerce.date(),
    author: z.string().min(1, "Author is required"),
    link: z.string().url("Link is required"),
});
