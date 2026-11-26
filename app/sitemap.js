import { SITE_URL } from "@/app/lib/contact";

// Nodig bij `output: "export"`: wordt bij het bouwen een statisch sitemap.xml.
export const dynamic = "force-static";

export default function sitemap() {
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
