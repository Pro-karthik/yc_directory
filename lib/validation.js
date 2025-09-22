import { z } from 'zod'

export const formSchema = z.object({
  title: z.string()
    .trim()
    .min(3, { message: "Title must be at least 3 characters." })
    .max(100, { message: "Title must be at most 100 characters." }),

  description: z.string()
    .trim()
    .min(3, { message: "Description must be at least 3 characters." })
    .max(200, { message: "Description must be at most 200 characters." }),

  // If you have fixed categories, use z.enum([...])
  // category: z.enum(['tech', 'health', 'finance'], { message: "Invalid category." }),
  category: z.string()
    .trim()
    .min(3, { message: "Category must be at least 3 characters." })
    .max(20, { message: "Category must be at most 20 characters." }),

  link: z.string()
    .url({ message: "Must be a valid URL." })
    .refine(
      async (url) => {
        try {
          const res = await fetch(url, { method: "HEAD" });
          const contentType = res.headers.get("content-type");
          return contentType?.startsWith('image/');
        } catch {
          return false;
        }
      },
      { message: "Link must point to a valid image." }
    ),

  pitch: z.string()
    .trim()
    .min(3, { message: "Pitch must be at least 3 characters." })
    .max(1000, { message: "Pitch must be at most 1000 characters." }),
});