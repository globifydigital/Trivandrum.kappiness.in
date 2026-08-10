import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://trivandrum.kappiness.in";

  
  const routes = [
    "",
    "/anxiety-counselling-kerala",
    "/depression-counselling-kerala",
    "/online-counselling-kerala",
    "/online-psychologist-kerala",
    "/relationship-counselling-kerala",
    "/psychologist-trivandrum",
    "/couple-counselling-trivandrum",
    "/child-psychologist-trivandrum",
    "/depression-anxiety-counselling-trivandrum",
    "/family-counselling-trivandrum",
    "/workplace-stress-counselling-trivandrum",
    "/sleep-therapy-trivandrum",
    "/ocd-counselling-trivandrum",
    "/grief-trauma-therapy-trivandrum",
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
