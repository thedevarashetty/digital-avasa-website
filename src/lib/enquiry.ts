import { z } from "zod";
import { services } from "@/content/studio";
import { studioConfig } from "@/config/site";

export const enquiryTypes = ["studio-project", "academy-programme", "academy-consultation", "academy-enrollment", "academy-curriculum"] as const;
export type EnquiryType = (typeof enquiryTypes)[number];

const name = z.string().trim().min(2, "Please enter your name").max(80, "That name is too long");
const whatsapp = z
  .string()
  .trim()
  .transform((v) => v.replace(/[\s()-]/g, ""))
  .refine((v) => /^(\+?91)?[6-9]\d{9}$/.test(v), "Enter a valid 10-digit Indian mobile number");
const email = z.string().trim().max(120).email("Enter a valid email address");
const optEmail = z.union([z.literal(""), email]).optional();
const opt = (max: number) => z.string().trim().max(max, "That's a bit long — please shorten it").optional().or(z.literal(""));
const url = z
  .string()
  .trim()
  .max(200)
  .optional()
  .or(z.literal(""))
  .refine((v) => !v || /^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/\S*)?$|^@[\w.]{2,30}$/i.test(v), "Enter a website or social media link (or @handle)");

export const profiles = ["College student", "Working professional", "Freelancer", "Business owner", "Aspiring digital marketer", "Career switcher", "Other"];

export const schemas = {
  "studio-project": z.object({
    name,
    business: z.string().trim().min(2, "Please enter your business name").max(100),
    email,
    whatsapp,
    service: z.string().refine((v) => v === "Not sure yet" || services.some((s) => s.name === v), "Choose the service you need"),
    website: url,
    description: z.string().trim().min(15, "Tell us a little more (at least 15 characters)").max(2000),
    budget: z
      .string()
      .optional()
      .or(z.literal(""))
      .refine((v) => !v || (studioConfig.budgetOptions as readonly string[]).includes(v), "Choose a budget range"),
  }),
  "academy-programme": z.object({
    name,
    whatsapp,
    email: optEmail,
    profile: z.string().refine((v) => profiles.includes(v), "Choose what describes you best"),
    programme: z.string().min(1),
    message: opt(1000),
  }),
  "academy-consultation": z.object({
    name,
    whatsapp,
    preferredTime: opt(60),
    question: opt(1000),
  }),
  "academy-enrollment": z.object({
    name,
    whatsapp,
    email,
    city: opt(60),
    profile: z.string().refine((v) => profiles.includes(v), "Choose what describes you best"),
    programme: z.string().min(1),
    acknowledge: z.literal("yes", { message: "Please confirm to continue" }),
  }),
  "academy-curriculum": z.object({
    name,
    whatsapp,
    email,
    profile: z.string().refine((v) => profiles.includes(v), "Choose what describes you best"),
  }),
} satisfies Record<EnquiryType, z.ZodTypeAny>;

export const enquiryLabels: Record<EnquiryType, string> = {
  "studio-project": "Studio project enquiry",
  "academy-programme": "Academy programme enquiry",
  "academy-consultation": "Academy free consultation",
  "academy-enrollment": "Academy enrollment request",
  "academy-curriculum": "Academy curriculum unlock",
};

export const fieldLabels: Record<string, string> = {
  name: "Name",
  business: "Business",
  email: "Email",
  whatsapp: "WhatsApp",
  service: "Service",
  website: "Website / social",
  description: "Project",
  budget: "Budget",
  profile: "Profile",
  programme: "Programme",
  message: "Message",
  preferredTime: "Preferred time",
  question: "Question",
  city: "City",
};

/** Plain-text summary used for WhatsApp fallbacks and notification emails. */
export function summarise(type: EnquiryType, data: Record<string, unknown>) {
  const lines = Object.entries(data)
    .filter(([k, v]) => v && k !== "acknowledge" && fieldLabels[k])
    .map(([k, v]) => `${fieldLabels[k]}: ${String(v)}`);
  return `${enquiryLabels[type]}\n${lines.join("\n")}`;
}
