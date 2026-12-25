import { firestoreDocUrl } from "@/lib/content";

/** Serves an image uploaded from the admin panel (stored base64 in Firestore images/{id}). Images never change, so cache forever. */
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || !/^[A-Za-z0-9_-]{8,64}$/.test(id)) return new Response("Not found", { status: 404 });
  const res = await fetch(firestoreDocUrl(`images/${id}`), { cache: "force-cache" });
  if (!res.ok) return new Response("Not found", { status: 404 });
  const fields = (await res.json())?.fields;
  const data: unknown = fields?.data?.stringValue;
  const type: unknown = fields?.type?.stringValue;
  if (typeof data !== "string" || typeof type !== "string" || !/^image\/(webp|png|jpeg)$/.test(type)) return new Response("Not found", { status: 404 });
  return new Response(Buffer.from(data, "base64"), {
    headers: { "Content-Type": type, "Cache-Control": "public, max-age=31536000, immutable", "X-Content-Type-Options": "nosniff" },
  });
}
