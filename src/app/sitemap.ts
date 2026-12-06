import type { MetadataRoute } from "next";
import { productWork } from "@/lib/data/productWork";
import { caseStudies } from "@/lib/data/caseStudies";

const BASE = "https://pooja-tumma.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: MetadataRoute.Sitemap = [
    { url: BASE, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    { url: `${BASE}/practice`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
  ];
  productWork.forEach((p) =>
    routes.push({
      url: `${BASE}/work/${p.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    })
  );
  caseStudies.forEach((c) =>
    routes.push({
      url: `${BASE}/case-studies/${c.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    })
  );
  return routes;
}
