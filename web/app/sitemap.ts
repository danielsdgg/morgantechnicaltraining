import type { MetadataRoute } from "next";

// Add each page here once it is built.
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/about-us/", "/software-engineering-course/", "/apply/", "/data-science-online-course/", "/cyber-security-online-course/", "/courses/applied-computing/", "/courses/graphics-design/", "/courses/cad-systems/", "/courses/spss/", "/contact-us/", "/linguistics/"].map((path) => ({
    url: `https://morgantechnicaltraining.co.ke${path}`,
  }));
}
