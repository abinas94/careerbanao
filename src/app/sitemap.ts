import type { MetadataRoute } from "next";

const BASE_URL = "https://careerbanao.in";

const tools = [
  "resume-builder",
  "cover-letter",
  "salary-calculator",
  "invoice-generator",
  "certificate-maker",
  "rent-agreement",
  "income-tax-calculator",
];

const locales = ["en", "hi"];

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: MetadataRoute.Sitemap = [];

  // Homepage for each locale
  for (const locale of locales) {
    routes.push({
      url: `${BASE_URL}/${locale}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    });
  }

  // Tool pages for each locale
  for (const locale of locales) {
    for (const tool of tools) {
      routes.push({
        url: `${BASE_URL}/${locale}/${tool}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.8,
      });
    }
  }

  return routes;
}
