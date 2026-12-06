import { proxyBackend, unauthorized } from "../../../lib/proxyBackend";

// A scan takes about 10-20 s, plus up to a minute when the free Render server
// is waking up. Without this, the route can be cut off before the backend answers.
export const maxDuration = 150;

export async function POST(req) {
  const token = req.cookies.get("token")?.value;
  if (!token) return unauthorized();

  // proxyBackend forwards the backend's status and message, and copes with
  // replies that aren't JSON (e.g. a gateway error page while Render wakes up).
  const formData = await req.formData();
  return proxyBackend("/scan/analyze", { method: "POST", token, formData });
}
