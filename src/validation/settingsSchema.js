import { z } from "zod";

export const settingsSchema = z.object({
  fullName: z
    .string()
    .min(3, "Full Name must be at least 3 characters"),

  email: z
    .string()
    .email("Please enter a valid email address"),

  theme: z.enum(["Light", "Dark"]),

  notifications: z.boolean()
});

export default settingsSchema;