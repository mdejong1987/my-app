import { SITE_URL } from "@/app/lib/contact";

// Nodig bij `output: "export"`: wordt bij het bouwen een statisch robots.txt.
export const dynamic = "force-static";

export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
