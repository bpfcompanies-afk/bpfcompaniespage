import type { MetadataRoute } from "next";
import { site } from "../config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/services", "/gema", "/about", "/contact", "/legales"];
  return pages.map((p) => ({
    url: `${site.url}${p}`,
    changeFrequency: "monthly",
    priority: p === "" ? 1 : 0.7,
  }));
}
