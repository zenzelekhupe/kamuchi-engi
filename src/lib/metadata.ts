import type { Metadata } from "next";
import { siteName } from "@/content/site";

export function pageMetadata(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName,
      locale: "en_ZA",
      url: path,
      title: `${title} | ${siteName}`,
      description,
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Kamuchi Engineering" }],
    },
    twitter: { card: "summary_large_image" },
  };
}
