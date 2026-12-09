/**
 * Centralized editable business details, navigation, categories, products,
 * promotions, and trust pillars for Gem Computers.
 *
 * IMPORTANT: All prices, original prices, availability labels, and build
 * specifications below are clearly marked sample placeholders. Replace them
 * with live inventory and finalized business details before production launch.
 */

export const BUSINESS_INFO = {
  name: "Gem Computers",
  tagline: "Everything Tech. All in One Place.",
  description:
    "Your single destination for laptops, desktop hardware, custom PC builds, precision repairs, CCTV surveillance, and enterprise networking.",
  announcement:
    "Complete IT, Hardware, CCTV & Networking Solutions — Custom Builds & Expert Support",
  // Phone & WhatsApp contact details
  phoneDisplay: "+91 63646 98297",
  phoneHref: "tel:+916364698297",
  whatsappNumber: "916364698297",
  whatsappHref:
    "https://wa.me/916364698297?text=Hello%20Gem%20Computers%2C%20I%20would%20like%20to%20enquire%20about%20your%20hardware%20or%20IT%20services.",
  email: "contact@gemcomputers.example",
  address: "GEM COMPUTERS, Bengaluru (Click to view on Google Maps)",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=12.9689203,77.5623952",
  googleMapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.0458134881424!2d77.5623952!3d12.968920299999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1700032de431%3A0x8d2bb941a0cb4937!2sGEM%20COMPUTERS!5e0!3m2!1sen!2sin!4v1796833113365!5m2!1sen!2sin",
  // Replace ratingScore / reviewCount with your live Google Business Profile figures
  googleRating: {
    label: "Google Customer Reviews",
    ratingScore: "", // e.g. "4.9"
    reviewCount: "", // e.g. "120+ Reviews"
    ctaLabel: "View Rating & Reviews on Google",
  },
  hours: [
    { days: "Mon – Sat", time: "9:30 AM – 8:00 PM" },
    { days: "Sunday", time: "By Appointment" },
  ],
  socials: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "YouTube", href: "https://youtube.com" },
  ],
} as const;

export interface NavItem {
  label: string;
  href: string;
  filterKey?: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Computers", href: "#products", filterKey: "Desktops" },
  { label: "Laptops", href: "#products", filterKey: "Laptops" },
  { label: "PC Builds", href: "#custom-builds" },
  { label: "Repairs", href: "#repairs" },
  { label: "CCTV", href: "#security-networking" },
  { label: "Networking", href: "#security-networking" },
  { label: "Contact", href: "#contact" },
];

export interface CategoryItem {
  id: string;
  title: string;
  description: string;
  image: string;
  href: string;
  filterKey?: string;
  tag: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: "laptops-computers",
    title: "Laptops & Computers",
    description:
      "Business ultrabooks, performance laptops, and ready-to-deploy desktop workstations.",
    image: "/images/categories/laptops-computers.webp",
    href: "#products",
    filterKey: "Laptops",
    tag: "01 / Computing",
  },
  {
    id: "custom-pc-builds",
    title: "Custom PC Builds",
    description:
      "Tailored gaming rigs and creator workstations built with clean cable routing and thermal balance.",
    image: "/images/categories/custom-pc.webp",
    href: "#custom-builds",
    tag: "02 / Bespoke Systems",
  },
  {
    id: "computer-repairs",
    title: "Computer Repairs",
    description:
      "Component-level diagnostics, screen & battery replacements, SSD/RAM upgrades, and thermal service.",
    image: "/images/categories/repairs.webp",
    href: "#repairs",
    tag: "03 / Diagnostics & Care",
  },
  {
    id: "cctv-surveillance",
    title: "CCTV & Surveillance",
    description:
      "High-definition IP cameras, NVR recording systems, and clean residential or commercial installation.",
    image: "/images/categories/cctv.webp",
    href: "#security-networking",
    tag: "04 / Security",
  },
  {
    id: "networking-solutions",
    title: "Networking Solutions",
    description:
      "Enterprise routers, managed PoE switches, Wi-Fi coverage planning, and structured cabling.",
    image: "/images/categories/networking.webp",
    href: "#security-networking",
    tag: "05 / Connectivity",
  },
  {
    id: "accessories-peripherals",
    title: "Accessories & Peripherals",
    description:
      "4K monitors, mechanical keyboards, ergonomic mice, docking stations, and studio desk essentials.",
    image: "/images/categories/accessories.webp",
    href: "#products",
    filterKey: "Peripherals",
    tag: "06 / Workspace",
  },
];

export type ProductFilter =
  | "All"
  | "Laptops"
  | "Desktops"
  | "Components"
  | "Peripherals"
  | "Networking & CCTV";

export interface ProductItem {
  id: string;
  name: string;
  category: Exclude<ProductFilter, "All">;
  categoryLabel: string;
  image: string;
  /** Editable placeholder price text — replace with live pricing */
  pricePlaceholder: string;
  /** Optional editable original price placeholder */
  originalPricePlaceholder?: string;
  /** Editable availability indicator — replace with live stock status */
  availability: string;
  shortSpec: string;
  highlights: string[];
}

export const PRODUCT_FILTERS: ProductFilter[] = [
  "All",
  "Laptops",
  "Desktops",
  "Components",
  "Peripherals",
  "Networking & CCTV",
];

export const FEATURED_PRODUCTS: ProductItem[] = [
  {
    id: "pro-gaming-laptop",
    name: "Performance Gaming Laptop",
    category: "Laptops",
    categoryLabel: "Gaming & Creator",
    image: "/images/products/gaming-laptop.webp",
    pricePlaceholder: "Price on Request (Sample)",
    originalPricePlaceholder: "MRP Placeholder",
    availability: "Check Availability",
    shortSpec: "High-refresh display, discrete graphics, and dual-fan cooling.",
    highlights: [
      "Configurable CPU & GPU tiers (Sample)",
      "High-refresh anti-glare panel",
      "NVMe SSD & dual-channel memory",
    ],
  },
  {
    id: "business-ultrabook",
    name: "Executive Aluminum Ultrabook",
    category: "Laptops",
    categoryLabel: "Business Laptop",
    image: "/images/products/business-laptop.webp",
    pricePlaceholder: "Price on Request (Sample)",
    availability: "Inquire for Stock",
    shortSpec: "Lightweight anodized chassis built for all-day productivity.",
    highlights: [
      "Precision aluminum unibody",
      "Thunderbolt / USB-C docking ready",
      "Enterprise security & warranty options",
    ],
  },
  {
    id: "studio-desktop-tower",
    name: "Studio Workstation Desktop",
    category: "Desktops",
    categoryLabel: "Desktop PC",
    image: "/images/products/desktop-pc.webp",
    pricePlaceholder: "Price on Request (Sample)",
    originalPricePlaceholder: "MRP Placeholder",
    availability: "Built to Order",
    shortSpec: "Quiet airflow tower engineered for office, CAD, and studio workloads.",
    highlights: [
      "Tool-less brushed aluminum enclosure",
      "Expandable PCIe & storage bays",
      "Tested for sustained thermal stability",
    ],
  },
  {
    id: "triple-fan-gpu",
    name: "Triple-Fan Discrete GPU",
    category: "Components",
    categoryLabel: "Graphics Hardware",
    image: "/images/products/gaming-gpu.webp",
    pricePlaceholder: "Price on Request (Sample)",
    availability: "Check Availability",
    shortSpec: "Multi-fan axial cooling for 3D rendering, AI workflows, and gaming.",
    highlights: [
      "Triple-fan heatsink architecture",
      "Multi-display 4K/8K output",
      "Available for standalone or custom builds",
    ],
  },
  {
    id: "mechanical-keyboard",
    name: "75% Aluminum Mechanical Keyboard",
    category: "Peripherals",
    categoryLabel: "Input & Desk",
    image: "/images/products/mechanical-keyboard.webp",
    pricePlaceholder: "Price on Request (Sample)",
    availability: "Inquire for Stock",
    shortSpec: "Wireless CNC aluminum frame with tactile hot-swappable switches.",
    highlights: [
      "Tri-mode wireless & USB-C",
      "Gasket-mounted acoustic dampening",
      "PBT double-shot keycaps",
    ],
  },
  {
    id: "studio-4k-monitor",
    name: "27\" Ultra-Thin 4K IPS Monitor",
    category: "Peripherals",
    categoryLabel: "Displays",
    image: "/images/products/monitor.webp",
    pricePlaceholder: "Price on Request (Sample)",
    originalPricePlaceholder: "MRP Placeholder",
    availability: "Check Availability",
    shortSpec: "Color-accurate borderless panel on an ergonomic aluminum stand.",
    highlights: [
      "4K UHD IPS anti-glare panel",
      "Single-cable USB-C power & video",
      "Height, tilt & pivot adjustment",
    ],
  },
  {
    id: "wifi-mesh-router",
    name: "Tri-Band Wi-Fi 6E / 7 Router",
    category: "Networking & CCTV",
    categoryLabel: "Networking",
    image: "/images/products/router.webp",
    pricePlaceholder: "Price on Request (Sample)",
    availability: "Inquire for Stock",
    shortSpec: "High-throughput wireless coverage for homes, studios, and offices.",
    highlights: [
      "Multi-gigabit WAN/LAN ports",
      "Seamless mesh expansion support",
      "Professional setup & placement available",
    ],
  },
  {
    id: "poe-turret-cctv",
    name: "4K PoE Turret CCTV Camera",
    category: "Networking & CCTV",
    categoryLabel: "Surveillance",
    image: "/images/products/cctv-camera.webp",
    pricePlaceholder: "Price on Request (Sample)",
    availability: "Check Availability",
    shortSpec: "Weather-sealed night-vision IP camera with single-cable PoE power.",
    highlights: [
      "4K ultra-HD optical sensor",
      "Smart motion & perimeter alerts",
      "Full NVR & mobile app integration",
    ],
  },
];

export const REPAIR_HIGHLIGHTS = [
  "Laptop screen, hinge, keyboard & battery replacement",
  "Motherboard diagnostics & power-rail troubleshooting",
  "NVMe SSD & high-speed RAM performance upgrades",
  "Deep thermal cleaning & precision repasting",
];

export const CUSTOM_BUILD_SPECS = [
  {
    label: "Processor Platform",
    value: "Configurable Multi-Core Tier (Editable)",
  },
  {
    label: "Graphics Architecture",
    value: "Workstation or Gaming GPU Options (Editable)",
  },
  {
    label: "Memory & Storage",
    value: "High-Speed DDR5 & Gen4/Gen5 NVMe (Editable)",
  },
  {
    label: "Thermal & Acoustic",
    value: "Airflow-Tuned Chassis & Custom Fan Curve",
  },
];

export interface TrustPillar {
  id: string;
  title: string;
  description: string;
  iconName: "Headset" | "ShieldCheck" | "Wrench" | "Sliders" | "Users";
}

export const TRUST_PILLARS: TrustPillar[] = [
  {
    id: "support",
    title: "Expert Technical Support",
    description:
      "Clear diagnostics and practical guidance across hardware, software, and network setups.",
    iconName: "Headset",
  },
  {
    id: "quality",
    title: "Quality Products",
    description:
      "Genuine components, laptops, peripherals, and surveillance hardware sourced for reliability.",
    iconName: "ShieldCheck",
  },
  {
    id: "repairs",
    title: "Reliable Repairs",
    description:
      "Careful, transparent servicing for laptops and desktops with thorough post-repair testing.",
    iconName: "Wrench",
  },
  {
    id: "custom",
    title: "Customized Solutions",
    description:
      "Systems, CCTV layouts, and Wi-Fi networks tailored around your exact space and workload.",
    iconName: "Sliders",
  },
  {
    id: "assistance",
    title: "Customer Assistance",
    description:
      "One responsive team for pre-purchase advice, installation, upgrades, and ongoing care.",
    iconName: "Users",
  },
];
