import { cache } from "react";
import { contentKeys, defaultContent, type Content, type ContentKey } from "./data";

const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;

/** Firestore REST URL for a document (public reads are allowed by the security rules). */
export function firestoreDocUrl(path: string) {
  return `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/${path}${apiKey ? `?key=${apiKey}` : ""}`;
}

/** Each content section is stored as one document, content/{key}, holding a JSON string. */
async function readSection(key: ContentKey): Promise<unknown> {
  if (!projectId) return undefined;
  try {
    const res = await fetch(firestoreDocUrl(`content/${key}`), { next: { tags: ["content"], revalidate: 3600 } });
    if (!res.ok) return undefined;
    const json = (await res.json())?.fields?.json?.stringValue;
    return typeof json === "string" ? JSON.parse(json) : undefined;
  } catch {
    return undefined;
  }
}

/** Live site content: Firestore when configured, otherwise (or for anything missing) the defaults in data.ts. */
export const getContent = cache(async (): Promise<Content> => {
  const [team, events, sponsors, editions, settings] = await Promise.all(contentKeys.map(readSection));
  return {
    team: Array.isArray(team) ? team : defaultContent.team,
    events: Array.isArray(events) ? events : defaultContent.events,
    sponsors: Array.isArray(sponsors) ? sponsors : defaultContent.sponsors,
    editions: Array.isArray(editions) ? editions : defaultContent.editions,
    settings: { ...defaultContent.settings, ...(settings && typeof settings === "object" ? settings : {}) },
  };
});
