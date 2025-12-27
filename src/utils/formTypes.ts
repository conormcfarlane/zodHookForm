import {z} from "zod";

export const contactFormSchema = z.object({
    firstName: z.string().min(1, "This field is required"),
    lastName: z.string().min(1, "This field is required"),
    email: z.string().min(1, "This field is required").email("Please enter a valid email address"),
    queryType: z.enum(["general-enquiry", "support-request"], {message: "Please select a query type"}),
    // ^^ enum means the value must be one of the specified strings
    message: z.string().min(1, "This field is required"),
    consent: z.boolean().refine((val) => val === true, {message: "To submit this form, you must consent to being contacted" }),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;
