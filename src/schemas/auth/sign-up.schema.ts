import { z } from "zod";

export const signUpSchema = z.object({
    name: z.string({error: "Name is required", }).min(1, {message: "Name is required"}),
    email: z.email({error: "Invalid email address"}),
    password: z.string({error: "Password is required", }).min(1, {message: "Password is required"}),
    confirmPassword: z.string({error: "Confirm password is required", }).min(1, {message: "Confirm password is required"}),
    sport: z.string({error: "Sport is required", }).min(1, {message: "Sport is required"}),
});

export type SignUpSchema = z.infer<typeof signUpSchema>;