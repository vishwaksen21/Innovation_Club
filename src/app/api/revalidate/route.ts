import { revalidateTag } from "next/cache";
import { createRemoteJWKSet, jwtVerify } from "jose";
import { firestoreDocUrl } from "@/lib/content";

const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
const googleKeys = createRemoteJWKSet(new URL("https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com"));

/** Called by the admin panel after a save: checks the caller is a signed-in admin, then refreshes the cached content. */
export async function POST(req: Request) {
  if (!projectId) return Response.json({ error: "Firebase is not configured" }, { status: 503 });
  const token = req.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  if (!token) return Response.json({ error: "Missing token" }, { status: 401 });
  try {
    const { payload } = await jwtVerify(token, googleKeys, { issuer: `https://securetoken.google.com/${projectId}`, audience: projectId });
    const email = typeof payload.email === "string" ? payload.email : "";
    // The security rules only let an admin read their own admins/{email} document, so this doubles as the admin check.
    const res = await fetch(firestoreDocUrl(`admins/${encodeURIComponent(email.toLowerCase())}`), { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" });
    if (!email || !res.ok) return Response.json({ error: "Not an admin" }, { status: 403 });
  } catch {
    return Response.json({ error: "Invalid token" }, { status: 401 });
  }
  revalidateTag("content");
  return Response.json({ ok: true });
}
