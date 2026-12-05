import { z } from "zod";

export const enquiryServices = [
  "Income Tax Filing",
  "GST Registration",
  "GST Monthly Filing",
  "GST Refund",
  "Project Reports",
  "Firm Registration",
  "Projected & Estimated Financial Statements",
  "Bookkeeping",
] as const;

export const enquirySchema = z.object({
  full_name: z
    .string()
    .trim()
    .min(1, "Please enter your full name.")
    .max(100, "Name must be 100 characters or fewer."),
  phone: z
    .string()
    .trim()
    .regex(/^[+()\d -]{7,20}$/, "Enter a valid phone number.")
    .refine((value) => value.replace(/\D/g, "").length >= 7, "Enter a valid phone number.")
    .refine((value) => value.replace(/\D/g, "").length <= 15, "Phone number is too long."),
  email: z
    .string()
    .trim()
    .email("Enter a valid email address.")
    .max(254, "Email address must be 254 characters or fewer."),
  service_required: z.enum(enquiryServices, {
    error: "Choose a service so we can direct your enquiry.",
  }),
  message: z
    .string()
    .trim()
    .min(1, "Please add a short message.")
    .max(1500, "Message must be 1,500 characters or fewer."),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
