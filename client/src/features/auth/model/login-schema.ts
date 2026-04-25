import * as z from "zod";

export const loginSchema = z.object({
    email: z
        .string()
        .trim()
        .toLowerCase()
        .min(1, "Email is required.")
        .email("Please enter a valid email address."),
    password: z
        .string()
        .min(1, "Password is required.")
        .min(8, "Must be at least 8 characters long."),
});

export type LoginFormValues = z.infer<typeof loginSchema>;