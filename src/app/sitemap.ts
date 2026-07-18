import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://onlineconsultation.kappiness.in";
  
  const routes = [
    "",
    "/anxiety-counselling-kerala",
    "/depression-counselling-kerala",
    "/online-counselling-kerala",
    "/online-psychologist-kerala",
    "/relationship-counselling-kerala",
    "/thank-you",
    "/privacy-policy",
    "/terms-of-service",
    "/terms",
    "/contact",
    "/disclaimer"
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));
}
