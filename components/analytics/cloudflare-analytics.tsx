import Script from "next/script";
import { CF_ANALYTICS_TOKEN } from "@/utils/env";

export default function CloudflareAnalytics() {
  if (!CF_ANALYTICS_TOKEN) return null;
  return (
    <Script
      defer
      type="module"
      src="https://static.cloudflareinsights.com/beacon.min.js"
      data-cf-beacon={`{"token": "${CF_ANALYTICS_TOKEN}"}`}
    ></Script>
  );
}
