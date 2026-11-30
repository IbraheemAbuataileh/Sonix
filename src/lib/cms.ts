/**
 * Products come from the PHP CMS (cms/api.php), managed in the admin at /cms/admin/.
 * Icons are stored as keys and resolved to components here, so query data stays serializable.
 */
import { queryOptions, useQuery } from "@tanstack/react-query";
import {
  Box,
  ChartNoAxesCombined,
  ContactRound,
  GraduationCap,
  Layers3,
  ShieldCheck,
  ShoppingCart,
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
  description: Copy;
  features: Copy[];
  icon: string;
  image: string | null;
  imageIllustrative: boolean;
  gallery: string[];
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
