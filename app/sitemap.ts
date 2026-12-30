import type { MetadataRoute } from "next";
import { listGalleryItems } from "@/lib/gallery";
import { listProducts } from "@/lib/products";
import { SITE_URL } from "@/lib/site-url";

// New products appear within a minute, the same as on /shop
export const revalidate = 60;

/**
 * The list of pages Google should know about. Shop products are added
 * automatically; hidden ones never are. /quote-request, /order and /admin are
 * left out on purpose.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // A storage hiccup should shorten the list, not break it
  const [products, gallery] = await Promise.all([
    listProducts().catch((err) => {
      console.error("[sitemap] could not load products", err);
      return [];
    }),
    listGalleryItems().catch((err) => {
      console.error("[sitemap] could not load gallery", err);
      return [];
    }),
  ]);

  return [
    { url: SITE_URL, images: gallery.map((g) => g.imageUrl) },
    { url: `${SITE_URL}/shop` },
    { url: `${SITE_URL}/custom` },
    ...products.map((p) => ({ url: `${SITE_URL}/shop/${p.slug}`, images: p.images })),
  ];
}
