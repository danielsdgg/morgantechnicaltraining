import type { MetadataRoute } from "next";

// Add each page here once it is built.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://morgantechnicaltraining.co.ke/" }, { url: "https://morgantechnicaltraining.co.ke/about-us/" }];
}
