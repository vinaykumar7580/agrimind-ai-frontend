import { proxyBackend } from "../../../../lib/proxyBackend";

// Allows for the Render server waking up (about a minute on the free plan).
export const maxDuration = 90;

export async function GET() {
  return proxyBackend("/market/forecast");
}
