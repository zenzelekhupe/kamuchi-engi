import type { MetadataRoute } from "next";
import { serviceHref, services } from "@/content/services";
import { siteUrl } from "@/content/site";

const paths = [
  "", "/about", "/services", "/industrial-cleaning", "/industries", "/projects",
  "/health-safety", "/contact", "/request-a-quote", "/privacy",
  ...services.map((s) => serviceHref(s.id)),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: `${siteUrl}${path || "/"}` }));
}
