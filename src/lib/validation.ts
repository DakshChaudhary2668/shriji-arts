import { z } from "zod";
export const shippingSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name.").max(100),
  email: z.email("Enter a valid email address."),
  phone: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number."),
  pincode: z.string().regex(/^[1-9]\d{5}$/, "Enter a valid 6-digit pincode."),
  city: z.string().trim().min(2, "Enter your city.").max(80),
  state: z.string().trim().min(2, "Choose your state.").max(80),
  address: z
    .string()
    .trim()
    .min(8, "Enter your house, street and locality.")
    .max(250),
});
export type ShippingValues = z.infer<typeof shippingSchema>;

export const bulkEnquirySchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(100),
  email: z.email("Enter a valid email address."),
  quantity: z
    .string()
    .regex(/^[1-9]\d{0,5}$/, "Enter an estimated quantity from 1 to 999999."),
  message: z
    .string()
    .trim()
    .min(10, "Tell us about the pieces or customization you have in mind.")
    .max(3000, "Keep your enquiry within 3000 characters."),
});
export type BulkEnquiryValues = z.infer<typeof bulkEnquirySchema>;
