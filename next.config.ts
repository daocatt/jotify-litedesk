import type { NextConfig } from "next";
import { execSync } from "child_process";

// Auto-run compile script before any Next.js build or dev start
// This ensures siteConfig.json and public icons are always in sync
try {
  execSync("node scripts/compile.js", { stdio: "inherit" });
} catch (e) {
  console.error("[jotify-litedesk] Failed to run compile script:", e);
}

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
