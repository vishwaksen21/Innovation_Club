"use client";

import { useEffect, useState } from "react";
import { signOut, type User } from "firebase/auth";
import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";
import { ArrowDown, ArrowUp, ExternalLink, Loader2, LogOut, Plus, Save, Trash2, Undo2 } from "lucide-react";
import clsx from "clsx";
import { fb } from "@/lib/firebase";
import { contentKeys, defaultContent, type ClubEvent, type Content, type ContentKey, type Edition, type Member, type Settings, type Sponsor, type Stat } from "@/lib/data";
import { FieldInput, type FieldDef } from "./fields";

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

/* ---------- what each section edits ---------- */

const teamFields: FieldDef<Member>[] = [
  { key: "name", label: "Name" },
  { key: "role", label: "Role", hint: "“Coordinator” goes in the coordinators row" },
  { key: "image", label: "Photo", type: "image", wide: true },
  { key: "linkedin", label: "LinkedIn URL", type: "text", wide: true },
].map((f) => ({ type: "text", ...f }) as FieldDef<Member>);

const eventFields: FieldDef<ClubEvent>[] = [
  { key: "title", label: "Title", type: "text" },
  { key: "slug", label: "Slug", type: "text", hint: "URL id, filled from the title" },
  { key: "kind", label: "Kind", type: "text", placeholder: "Workshop, Competition…" },
  { key: "short", label: "Home panel label", type: "text", hint: "leave empty to hide from home" },
  { key: "subtitle", label: "Subtitle", type: "text" },
  { key: "date", label: "Date", type: "text" },
  { key: "time", label: "Time", type: "text" },
  { key: "venue", label: "Venue", type: "text" },
  { key: "summary", label: "Summary", type: "textarea", wide: true },
  { key: "facts", label: "Facts", type: "facts", wide: true },
  { key: "poster", label: "Poster", type: "image-dims", wide: true },
  { key: "href", label: "Link", type: "text", hint: "optional button link" },
  { key: "featured", label: "Flagship event", type: "checkbox" },
  { key: "photos", label: "Photos", type: "photos", hint: "shown under the event on the Events page" },
];

const sponsorFields: FieldDef<Sponsor>[] = [
  { key: "name", label: "Name", type: "text" },
  { key: "note", label: "Note", type: "text", placeholder: "Hackathon Partner · 2025" },
  { key: "logo", label: "Logo", type: "image-dims", wide: true },
  { key: "plate", label: "Logo background", type: "color", hint: "for logos made for a dark background" },
];

const editionFields: FieldDef<Edition>[] = [
  { key: "year", label: "Year", type: "text" },
  { key: "title", label: "Title", type: "text" },
  { key: "date", label: "Date", type: "text" },
  { key: "venue", label: "Venue", type: "text" },
  { key: "summary", label: "Summary", type: "textarea", wide: true },
  { key: "facts", label: "Facts", type: "lines", wide: true },
  { key: "winners", label: "Winners", type: "lines", wide: true },
  { key: "photos", label: "Photos", type: "photos", hint: "shown in About → Our Journey" },
];

const statFields: FieldDef<Stat>[] = [
  { key: "prefix", label: "Prefix", type: "text", placeholder: "₹" },
  { key: "value", label: "Number", type: "number" },
  { key: "suffix", label: "Suffix", type: "text", placeholder: "+, K, H" },
  { key: "label", label: "Label", type: "text" },
];

const pillarFields: FieldDef<Settings["pillars"][number]>[] = [
  { key: "title", label: "Title", type: "text" },
  { key: "text", label: "Text (back of the card)", type: "textarea", wide: true },
];

type S = Settings;
const settingsGroups: { title: string; fields: FieldDef<S>[] }[] = [
  {
    title: "Home page",
    fields: [
      { key: "heroText", label: "Hero text", type: "textarea", wide: true },
      { key: "whatIsText", label: "“What is Innovation Club?”", type: "textarea", wide: true },
      { key: "whatWeDoIntro", label: "“What We Do” intro", type: "textarea", wide: true },
      { key: "facultyCoordinator", label: "Faculty coordinator", type: "text" },
    ],
  },
  {
    title: "About page",
    fields: [
      { key: "aboutParagraphs", label: "About paragraphs", type: "lines", hint: "one paragraph per line", wide: true },
      { key: "mission", label: "Mission", type: "textarea" },
      { key: "vision", label: "Vision", type: "textarea" },
    ],
  },
  {
    title: "Flagship event page",
    fields: [
      { key: "hackathonTagline", label: "Tagline", type: "text" },
      { key: "hackathonSite", label: "Hackathon website", type: "text" },
      { key: "hackathonAbout", label: "Paragraphs", type: "lines", hint: "one paragraph per line", wide: true },
    ],
  },
  {
    title: "Contact & links",
    fields: [
      { key: "email", label: "Email", type: "text" },
      { key: "phone", label: "Phone", type: "text" },
      { key: "instagram", label: "Instagram URL", type: "text" },
      { key: "linkedin", label: "LinkedIn URL", type: "text" },
      { key: "address", label: "Address", type: "textarea" },
      { key: "mapsUrl", label: "Google Maps link", type: "text" },
    ],
  },
];

/** Returns a message for the first thing that would break the page, or null. */
function validate(key: ContentKey, value: unknown): string | null {
  const need = (items: Record<string, unknown>[], fields: string[], what: string) => {
    for (const [i, it] of items.entries())
      for (const f of fields) {
        const v = f.includes(".") ? (it[f.split(".")[0]] as Record<string, unknown> | undefined)?.[f.split(".")[1]] : it[f];
        if (v === undefined || v === "") return `${what} #${i + 1}: “${f.split(".")[0]}” is required.`;
      }
    return null;
  };
  // Pages render images with next/image, which only accepts site paths (uploads are /api/img/…) and needs a size.
  const badImg = (what: string, img?: { src: string; width: number; height: number } | string) => {
    if (!img) return null;
    const src = typeof img === "string" ? img : img.src;
    if (!src.startsWith("/")) return `${what}: upload the image, or use a path starting with “/”.`;
    if (typeof img !== "string" && (!(img.width > 0) || !(img.height > 0))) return `${what}: the image needs a width and height.`;
    return null;
  };
  const first = (msgs: (string | null)[]) => msgs.find(Boolean) ?? null;
  const badPhotos = (what: string, photos?: { src: string; width: number; height: number }[]) => first((photos ?? []).map((p, i) => badImg(`${what}, photo ${i + 1}`, p)));
  switch (key) {
    case "team": return need(value as Member[], ["name", "role", "image"], "Member") ?? first((value as Member[]).map((m) => badImg(m.name, m.image)));
    case "sponsors": return need(value as Sponsor[], ["name", "note"], "Sponsor") ?? first((value as Sponsor[]).map((sp) => badImg(sp.name, sp.logo)));
    case "editions": return need(value as Edition[], ["year", "title", "summary"], "Edition") ?? first((value as Edition[]).map((e) => badPhotos(e.year, e.photos)));
    case "events": {
      const evs = value as ClubEvent[];
      const slugs = evs.map((e) => e.slug);
      const dup = slugs.find((s, i) => slugs.indexOf(s) !== i);
      return need(evs as never, ["title", "slug", "kind", "summary", "poster.src"], "Event") ?? first(evs.map((e) => badImg(e.title, e.poster) ?? badPhotos(e.title, e.photos))) ?? (dup ? `Two events use the slug “${dup}”.` : null);
    }
    case "settings": return null;
  }
}

/* ---------- dashboard ---------- */

const tabs: { key: ContentKey; label: string }[] = [
  { key: "team", label: "Team" },
  { key: "events", label: "Events" },
  { key: "sponsors", label: "Sponsors" },
  { key: "editions", label: "Hackathon Editions" },
  { key: "settings", label: "Site Text & Links" },
];

export function Dashboard({ user }: { user: User }) {
  const [saved, setSaved] = useState<Content | null>(null);
  const [draft, setDraft] = useState<Content | null>(null);
  const [tab, setTab] = useState<ContentKey>("team");
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  // Read straight from Firestore (not the cached pages) so the editor always starts from the latest save.
  useEffect(() => {
    const { db } = fb();
    Promise.all(
      contentKeys.map(async (k) => {
        const snap = await getDoc(doc(db, "content", k));
        const json = snap.exists() ? snap.data().json : undefined;
        return typeof json === "string" ? JSON.parse(json) : undefined;
      }),
    )
      .then(([team, events, sponsors, editions, settings]) => {
        const c: Content = {
          team: team ?? defaultContent.team,
          events: events ?? defaultContent.events,
          sponsors: sponsors ?? defaultContent.sponsors,
          editions: editions ?? defaultContent.editions,
          settings: { ...defaultContent.settings, ...settings },
        };
        setSaved(c);
        setDraft(structuredClone(c));
      })
      .catch(() => setStatus({ ok: false, text: "Could not load content. Check your connection and refresh." }));
  }, []);

  if (!saved || !draft) return status ? <p className="text-red-400">{status.text}</p> : <p className="flex items-center gap-2 text-ink-2"><Loader2 className="animate-spin" size={18} /> Loading content…</p>;

  const dirty = (k: ContentKey) => JSON.stringify(draft[k]) !== JSON.stringify(saved[k]);
  const set = <K extends ContentKey>(k: K, v: Content[K]) => {
    setDraft({ ...draft, [k]: v });
    setStatus(null);
  };

  async function save() {
    const value = draft![tab];
    const problem = validate(tab, value);
    if (problem) return setStatus({ ok: false, text: problem });
    setBusy(true);
    setStatus(null);
    try {
      const json = JSON.stringify(value);
      await setDoc(doc(fb().db, "content", tab), { json, updatedAt: serverTimestamp(), updatedBy: user.email });
      setSaved({ ...saved!, [tab]: JSON.parse(json) });
      const res = await fetch("/api/revalidate", { method: "POST", headers: { Authorization: `Bearer ${await user.getIdToken()}` } });
      setStatus(res.ok ? { ok: true, text: "Saved. The live site is updated." } : { ok: true, text: "Saved. The live site will show it within the hour." });
    } catch {
      setStatus({ ok: false, text: "Save failed. You may not have permission, or the connection dropped." });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="heading text-5xl md:text-6xl">Admin Panel</h1>
          <p className="mt-1 text-sm text-ink-2">Signed in as {user.email}</p>
        </div>
        <div className="flex gap-2">
          <a href="/" target="_blank" className="inline-flex items-center gap-1.5 rounded-full border border-line-2 px-4 py-2 text-sm text-white hover:border-accent">View site <ExternalLink size={14} /></a>
          <button onClick={() => signOut(fb().auth)} className="inline-flex items-center gap-1.5 rounded-full border border-line-2 px-4 py-2 text-sm text-white hover:border-accent"><LogOut size={14} /> Sign out</button>
        </div>
      </div>

      <div role="tablist" className="mt-8 flex gap-2 overflow-x-auto pb-1">
        {tabs.map((t) => (
          <button key={t.key} role="tab" aria-selected={tab === t.key} onClick={() => { setTab(t.key); setStatus(null); }}
            className={clsx("shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition", tab === t.key ? "bg-accent text-on-accent" : "border border-line-2 text-ink-2 hover:text-white")}>
            {t.label}{dirty(t.key) && " •"}
          </button>
        ))}
      </div>

      {/* Sticky save bar */}
      <div className="sticky top-[76px] z-20 mt-4 flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-card/95 px-4 py-3 backdrop-blur">
        <button onClick={save} disabled={busy || !dirty(tab)} className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2 text-sm font-bold text-on-accent disabled:opacity-40">
          {busy ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />} Save {tabs.find((t) => t.key === tab)!.label}
        </button>
        {dirty(tab) && (
          <button onClick={() => set(tab, structuredClone(saved[tab]))} className="inline-flex items-center gap-1.5 text-sm text-ink-3 hover:text-white"><Undo2 size={14} /> Discard changes</button>
        )}
        <span className={clsx("text-sm", status ? (status.ok ? "text-green" : "text-red-400") : "text-ink-3")}>
          {status?.text ?? (dirty(tab) ? "Unsaved changes" : "All changes saved")}
        </span>
      </div>

      <div className="mt-6">
        {tab === "team" && <ListEditor items={draft.team} onChange={(v) => set("team", v)} fields={teamFields} title={(m) => m.name || "New member"} sub={(m) => m.role}
          blank={{ name: "", role: "Coordinator", image: "" }} />}
        {tab === "events" && <ListEditor items={draft.events} onChange={(v) => set("events", v)} fields={eventFields} title={(e) => e.title || "New event"} sub={(e) => e.kind}
          blank={{ slug: "", kind: "", title: "", summary: "", poster: { src: "", width: 0, height: 0 } }}
          derive={(next, prev) => (prev && next.title !== prev.title && (!prev.slug || prev.slug === slugify(prev.title)) ? { ...next, slug: slugify(next.title) } : next)}
          note="Order here is the order on the Events page and the home page panels." />}
        {tab === "sponsors" && <ListEditor items={draft.sponsors} onChange={(v) => set("sponsors", v)} fields={sponsorFields} title={(s) => s.name || "New sponsor"} sub={(s) => s.note}
          blank={{ name: "", note: "" }} />}
        {tab === "editions" && <ListEditor items={draft.editions} onChange={(v) => set("editions", v)} fields={editionFields} title={(e) => `${e.year} · ${e.title}`} sub={(e) => e.date}
          blank={{ year: String(new Date().getFullYear()), date: "", venue: "", title: "", summary: "", facts: [] }} note="Newest first." />}
        {tab === "settings" && <SettingsEditor value={draft.settings} onChange={(v) => set("settings", v)} />}
      </div>
    </div>
  );
}

/* ---------- editors ---------- */

function ListEditor<T extends object>({ items, onChange, fields, title, sub, blank, derive, note }: {
  items: T[];
  onChange: (v: T[]) => void;
  fields: FieldDef<T>[];
  title: (item: T) => string;
  sub?: (item: T) => string | undefined;
  blank: T;
  derive?: (next: T, prev: T) => T;
  note?: string;
}) {
  const [open, setOpen] = useState<number | null>(null);
  const update = (i: number, next: T) => onChange(items.map((it, j) => (j === i ? (derive ? derive(next, it) : next) : it)));
  const move = (i: number, d: -1 | 1) => {
    const out = [...items];
    [out[i], out[i + d]] = [out[i + d], out[i]];
    onChange(out);
    if (open === i) setOpen(i + d);
  };
  const remove = (i: number) => {
    if (!confirm(`Delete “${title(items[i])}”?`)) return;
    onChange(items.filter((_, j) => j !== i));
    setOpen(null);
  };

  return (
    <div>
      {note && <p className="mb-3 text-sm text-ink-3">{note}</p>}
      <ul className="space-y-2">
        {items.map((it, i) => (
          <li key={i} className="rounded-2xl border border-line bg-card">
            <div className="flex items-center gap-2 px-4 py-3">
              <button onClick={() => setOpen(open === i ? null : i)} className="min-w-0 flex-1 text-left">
                <span className="block truncate font-semibold text-white">{title(it)}</span>
                {sub?.(it) && <span className="block truncate text-xs text-ink-3">{sub(it)}</span>}
              </button>
              <IconBtn label="Move up" disabled={i === 0} onClick={() => move(i, -1)}><ArrowUp size={16} /></IconBtn>
              <IconBtn label="Move down" disabled={i === items.length - 1} onClick={() => move(i, 1)}><ArrowDown size={16} /></IconBtn>
              <IconBtn label="Delete" onClick={() => remove(i)}><Trash2 size={16} /></IconBtn>
            </div>
            {open === i && (
              <div className="grid gap-4 border-t border-line p-4 sm:grid-cols-2">
                {fields.map((f) => (
                  <FieldInput key={f.key} field={f} value={it[f.key]} onChange={(v) => update(i, { ...it, [f.key]: v })} />
                ))}
              </div>
            )}
          </li>
        ))}
      </ul>
      <button onClick={() => { onChange([...items, structuredClone(blank)]); setOpen(items.length); }}
        className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-dashed border-accent/60 px-4 py-2 text-sm font-semibold text-accent hover:border-accent">
        <Plus size={16} /> Add
      </button>
    </div>
  );
}

function SettingsEditor({ value, onChange }: { value: Settings; onChange: (v: Settings) => void }) {
  const box = "rounded-2xl border border-line bg-card p-5";
  return (
    <div className="space-y-5">
      {settingsGroups.map((g) => (
        <fieldset key={g.title} className={box}>
          <legend className="px-1 text-lg font-bold text-accent">{g.title}</legend>
          <div className="mt-2 grid gap-4 sm:grid-cols-2">
            {g.fields.map((f) => (
              <FieldInput key={f.key} field={f} value={value[f.key]} onChange={(v) => onChange({ ...value, [f.key]: v ?? (Array.isArray(value[f.key]) ? [] : "") })} />
            ))}
          </div>
        </fieldset>
      ))}
      <fieldset className={box}>
        <legend className="px-1 text-lg font-bold text-accent">Home stats band</legend>
        <p className="mb-3 text-sm text-ink-3">Icons are fixed by position: people, trophy, clock, bulb.</p>
        <ListEditor items={value.stats} onChange={(stats) => onChange({ ...value, stats })} fields={statFields} title={(s) => `${s.prefix ?? ""}${s.value}${s.suffix ?? ""} ${s.label}`} blank={{ value: 0, label: "" }} />
      </fieldset>
      <fieldset className={box}>
        <legend className="px-1 text-lg font-bold text-accent">“What We Do” cards</legend>
        <p className="mb-3 text-sm text-ink-3">Icons are fixed by position: rocket, calendar, bulb.</p>
        <ListEditor items={value.pillars} onChange={(pillars) => onChange({ ...value, pillars })} fields={pillarFields} title={(p) => p.title || "New card"} blank={{ title: "", text: "" }} />
      </fieldset>
    </div>
  );
}

function IconBtn({ label, children, ...rest }: { label: string; children: React.ReactNode } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button aria-label={label} title={label} className="grid size-9 place-items-center rounded-full text-ink-2 hover:bg-white/10 hover:text-white disabled:opacity-30" {...rest}>
      {children}
    </button>
  );
}
