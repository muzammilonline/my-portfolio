import { cacheLife } from "next/cache";

/** Build-time timestamp, cached forever so the page stays fully static. */
export async function getBuildDate(): Promise<string> {
  "use cache";
  cacheLife("max");
  return new Date().toISOString();
}
