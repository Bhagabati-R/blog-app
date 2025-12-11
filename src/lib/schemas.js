import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
  password: z.string().min(6, { message: "Password must be at least 6 characters" }),
});

export const postSchema = z.object({
  title: z.string().min(5, { message: "Title must be at least 5 characters" }).max(100),
  content: z.string().min(20, { message: "Content must be at least 20 characters" }),
  type: z.enum(["blog", "forum"]),
});

export const commentSchema = z.object({
  content: z.string().min(1, { message: "Message cannot be empty" }),
});


