import { z } from "zod";

export const signInSchema = z.object({
    email: z.email({error: "Invalid email address"}),
    password: z.string({error: "Password is required", }).min(1, {message: "Password is required"}),
});

export type SignInSchema = z.infer<typeof signInSchema>;