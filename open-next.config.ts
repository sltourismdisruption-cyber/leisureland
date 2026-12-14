import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Every page is prerendered at build time from TinaCloud content and a Tina edit
// triggers a fresh build, so a read-only cache served from the static assets is
// all we need (no R2 bucket, no runtime TinaCloud calls).
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
