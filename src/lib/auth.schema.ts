import {z} from "zod";

export const loginSchema = z.object({
  email: z
      .string()
      .trim()
      .email("Invalid email address")
      .min(1, {message: "Email is required"}),
  password: z
    .string()
    .min(1, "Password is required"),
});

export type LoginRequest = z.infer<typeof loginSchema>;

export const createUserSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(1, "First Name is required"),
  lastName: z
    .string()
    .min(1, "Last Name is required"),
  email: z
    .string()
    .trim()
    .email("Invalid email address")
    .min(1, {message: "Email is required"}),
  password: z
    .string()
    .trim()
    .min(1, "Password is required")
    .min(4, "Password must be at least 8 characters"),
  // confirmPassword: z
  //   .string()
  //   .trim()
  //   .min(1, "Confirm Password is required"),

    mfaEnabled: z.boolean().optional()
})
  // .refine((data) => data.password === data.confirmPassword, {
  //   path: ["confirmPassword"],
  //   message: "Password do not match"
  // })

export type CreateUserRequest = z.infer<typeof createUserSchema>;


export const verifySchema = z.object({
    email: z
        .string()
        .trim()
        .email("Invalid email address")
        .min(1, {message: "Email is required"}),
    code: z
        .string()
        .min(1, "Code is required"),
});

export type VerifyRequest = z.infer<typeof verifySchema>;
