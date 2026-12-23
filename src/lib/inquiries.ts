import { z } from "zod";

/** Shape of the project inquiry form, shared by the browser form and the server function. */
export const inquirySchema = z.object({
  name: z.string().trim().min(1, "Please tell us your name").max(100),
  email: z.string().trim().email("Enter a valid email address").max(255),
  company: z.string().trim().max(120),
  projectType: z.string().trim().max(60),
  message: z.string().trim().min(10, "Tell us a little more about your project").max(3000),
  // Hidden field a person leaves empty; bots fill it.
  trap: z.string().max(200),
});

export type InquiryInput = z.infer<typeof inquirySchema>;
