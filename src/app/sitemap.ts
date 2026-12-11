// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import type { MetadataRoute } from "next";

// One page, so one entry.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://gripto.io/" }];
}
