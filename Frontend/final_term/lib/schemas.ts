import { z } from "zod";

export const LoginSchema = z.object({
  s_username: z.string().min(1, "Username is required"),
  s_password: z.string().min(6, "Password must be at least 6 characters"),
});

export const UpdateProfileSchema = z.object({
  s_fullname: z.string().min(2, "Full name is too short").optional(),
  s_phone: z.string().optional(),
  s_email: z.string().email("Invalid email address").optional(),
  s_gender: z.enum(["male", "female"]).optional(),
});