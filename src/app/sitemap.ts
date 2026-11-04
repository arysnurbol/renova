import { indexable, siteUrl } from "@/config/business";
import { locales } from "@/i18n";
import type { MetadataRoute } from "next";

const paths = ["", "/privacy"];

export default function sitemap(): MetadataRoute.Sitemap {
  if (!indexable) return [];
  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: `${siteUrl}/${locale}${path}`,
      alternates: {
        languages: {
          ru: `${siteUrl}/ru${path}`,
          kk: `${siteUrl}/kk${path}`,
          "x-default": `${siteUrl}/ru${path}`,
        },
      },
    })),
  );
}
