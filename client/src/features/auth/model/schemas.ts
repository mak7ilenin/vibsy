import * as z from "zod";

export const loginSchema = z.object({
    email: z
        .string()
        .trim()
        .toLowerCase()
        .min(1, "Email is required")
        .email("Please enter a valid email address"),
    password: z
        .string()
        .min(1, "Password is required")
        .min(8, "Must be at least 8 characters long"),
});

export const registrationSchema = z.object({
    email: z
        .string()
        .trim()
        .toLowerCase()
        .min(1, 'Email is required')
        .email('Please enter a valid email address'),

    password: z
        .string()
        .min(1, "Password is required")
        .min(8, "Must be at least 8 characters long")
        .max(72, "The length must not exceed 72 characters"),

    confirmPassword: z
        .string()
        .min(1, "Please confirm your password")
}).refine((data) => data.password === data.confirmPassword, {
    error: "Passwords don't match",
    path: ['confirmPassword']
});


export type LoginFormValues = z.infer<typeof loginSchema>;
export type RegistrationFormValues = z.infer<typeof registrationSchema>;