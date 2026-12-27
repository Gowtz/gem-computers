import { z } from "zod";

export const PRODUCT_CATEGORIES = [
  "Laptops",
  "Desktops",
  "Components",
  "Peripherals",
  "Networking & CCTV",
] as const;

export const AVAILABILITY_OPTIONS = [
  "In Stock",
  "Check Availability",
  "Inquire for Stock",
  "Built to Order",
  "Out of Stock",
] as const;

export function slugifyProductName(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export const productFormSchema = z.object({
  name: z.string().trim().min(2, "Product name must be at least 2 characters").max(120),
  slug: z
    .string()
    .trim()
    .min(2, "Slug must be at least 2 characters")
    .max(80)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug may only contain lowercase letters, numbers, and hyphens"),
  sku: z
    .string()
    .trim()
    .max(60)
    .optional()
    .transform((v) => (v && v.length > 0 ? v : null)),
  category: z
    .string()
    .trim()
    .min(2, "Category is required")
    .max(50, "Category name is too long"),
  shortSpec: z.string().trim().min(8, "Short spec must be at least 8 characters").max(260),
  highlights: z
    .array(z.string().trim().min(1).max(160))
    .max(8, "Maximum 8 highlight bullets"),
  priceMode: z.enum(["numeric", "request"]),
  priceInr: z
    .number()
    .finite()
    .min(0)
    .max(50_000_000)
    .nullable()
    .optional(),
  mrpInr: z
    .number()
    .finite()
    .min(0)
    .max(50_000_000)
    .nullable()
    .optional(),
  priceLabel: z
    .string()
    .trim()
    .max(60)
    .optional()
    .transform((v) => (v && v.length > 0 ? v : null)),
  stockQty: z.number().int().min(0).max(100_000),
  availability: z.string().trim().min(2).max(40),
  isPublished: z.boolean(),
  isFeatured: z.boolean(),
  sortOrder: z.number().int().min(0).max(100_000),
  imageId: z.string().uuid().nullable().optional(),
  removeImage: z.boolean().optional(),
});

export type ProductFormInput = z.infer<typeof productFormSchema>;

export const adminEmailSchema = z.object({
  email: z.string().trim().toLowerCase().email("Enter a valid Google email address"),
  name: z
    .string()
    .trim()
    .max(80)
    .optional()
    .transform((v) => (v && v.length > 0 ? v : null)),
  /** Only "owner" or "staff" can be assigned; "dev" is exclusive and cannot be created. */
  role: z.enum(["owner", "staff"]),
});

export const categoryFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Category name must be at least 2 characters")
    .max(50, "Category name must be under 50 characters"),
});

export function formatInrFromPaise(paise: number): string {
  const rupees = Math.round(paise / 100);
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(rupees);
}
