/**
 * Products, site settings (contact details, home stats) and contact form messages go through
 * the PHP CMS (cms/api.php), managed in the admin at /cms/admin/.
 * Icons are stored as keys and resolved to components here, so query data stays serializable.
 */
import { queryOptions, useQuery } from "@tanstack/react-query";
import {
  Award,
  Box,
  Building2,
  ChartNoAxesCombined,
  Clock,
  ContactRound,
  Globe2,
  GraduationCap,
  Headset,
  Layers,
  Layers3,
  ShieldCheck,
  ShoppingCart,
  Star,
  Truck,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import type { Copy } from "./sonex-content";

export type Product = {
  slug: string;
  name: Copy;
  short: Copy;
  category: Copy;
  /** Plain text, for the page header and meta tags. */
  description: Copy;
  /** Sanitized HTML from the CMS editor (empty string when there is none). */
  descriptionHtml: Copy;
  features: Copy[];
  icon: string;
  image: string | null;
  imageIllustrative: boolean;
  gallery: string[];
};

export type Stat = { value: string; label: Copy; icon: string };

export type SiteSettings = {
  contact: {
    heading: Copy | null;
    intro: Copy | null;
    email: string | null;
    phone: string | null;
    location: Copy | null;
  };
  stats: Stat[];
};

export type ContactMessage = {
  name: string;
  email: string;
  company: string;
  service: string;
  message: string;
  language: "en" | "ar";
  /** Honeypot: hidden from people, so only bots fill it. */
  website: string;
};

/** Base URL of the CMS folder. Override with VITE_CMS_URL (e.g. https://example.com/cms). */
const CMS_URL =
  (import.meta.env["VITE_CMS_URL"] as string | undefined)?.replace(/\/$/, "") || "/cms";

/**
 * A relative CMS URL only resolves in the browser. During server rendering (the static
 * build's prerender pass) there is nothing to fetch, so pages render their loading state
 * and the browser fills in the products.
 */
const canFetch = () => typeof window !== "undefined" || /^https?:\/\//.test(CMS_URL);

export class ProductNotFoundError extends Error {}

async function getJson<T>(query: string): Promise<T> {
  const res = await fetch(`${CMS_URL}/api.php?${query}`, {
    headers: { Accept: "application/json" },
  });
  if (res.status === 404) throw new ProductNotFoundError("Product not found");
  if (!res.ok) throw new Error(`CMS request failed (${res.status})`);
  return (await res.json()) as T;
}

export const productsQuery = queryOptions({
  queryKey: ["products"],
  queryFn: async () => (await getJson<{ products: Product[] }>("resource=products")).products,
  staleTime: 60_000,
});

export const productQuery = (slug: string) =>
  queryOptions({
    queryKey: ["product", slug],
    queryFn: async () =>
      (await getJson<{ product: Product }>(`resource=product&slug=${encodeURIComponent(slug)}`))
        .product,
    staleTime: 60_000,
    retry: (count, error) => !(error instanceof ProductNotFoundError) && count < 2,
  });

export const settingsQuery = queryOptions({
  queryKey: ["settings"],
  queryFn: () => getJson<SiteSettings>("resource=settings"),
  staleTime: 60_000,
});

export function useSiteSettings() {
  return useQuery({ ...settingsQuery, enabled: canFetch() });
}

export class ContactError extends Error {
  constructor(
    readonly kind: "invalid" | "rate-limited" | "failed",
    readonly fields: string[] = [],
  ) {
    super(kind);
  }
}

/** Stores a contact form message in the CMS, where it appears under Messages in the admin. */
export async function sendContactMessage(message: ContactMessage): Promise<void> {
  let res: Response;
  try {
    res = await fetch(`${CMS_URL}/api.php?resource=contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(message),
    });
  } catch {
    throw new ContactError("failed");
  }
  if (res.ok) return;
  if (res.status === 429) throw new ContactError("rate-limited");
  if (res.status === 422) {
    const body = (await res.json().catch(() => ({}))) as { fields?: string[] };
    throw new ContactError("invalid", body.fields ?? []);
  }
  throw new ContactError("failed");
}

export function useProducts() {
  return useQuery({ ...productsQuery, enabled: canFetch() });
}

export { canFetch };

const productIcons: Record<string, LucideIcon> = {
  layers: Layers3,
  users: UsersRound,
  shield: ShieldCheck,
  truck: Truck,
  graduation: GraduationCap,
  chart: ChartNoAxesCombined,
  contact: ContactRound,
  cart: ShoppingCart,
  box: Box,
};

export function productIcon(key: string): LucideIcon {
  return productIcons[key] ?? Box;
}

/** Keys match STAT_ICONS in cms/lib.php. */
const statIcons: Record<string, LucideIcon> = {
  projects: Layers,
  clients: UsersRound,
  satisfaction: Star,
  industries: Building2,
  years: Clock,
  awards: Award,
  countries: Globe2,
  support: Headset,
};

export function statIcon(key: string): LucideIcon {
  return statIcons[key] ?? Layers;
}
