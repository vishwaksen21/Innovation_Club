"use client";

import { useRef, useState } from "react";
import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { ArrowLeft, ArrowRight, ImageUp, ImagePlus, Loader2, X } from "lucide-react";
import { fb } from "@/lib/firebase";
import type { Photo } from "@/lib/data";

export const inputCls =
  "w-full rounded-lg border border-line-2 bg-bg px-3 py-2.5 text-sm text-ink placeholder:text-ink-3 focus:border-accent focus:outline-none";

export type Img = { src: string; width: number; height: number };

export type FieldDef<T> = {
  key: keyof T & string;
  label: string;
  type: "text" | "textarea" | "number" | "checkbox" | "lines" | "facts" | "color" | "image" | "image-dims" | "photos";
  hint?: string;
  placeholder?: string;
  wide?: boolean;
};

/** One form control for one property of an item. */
export function FieldInput<T>({ field, value, onChange }: { field: FieldDef<T>; value: unknown; onChange: (v: unknown) => void }) {
  const label = (
    <span className="label">
      {field.label}
      {field.hint && <span className="ml-2 font-normal tracking-normal text-ink-3 normal-case">{field.hint}</span>}
    </span>
  );
  const wrap = (control: React.ReactNode) => <label className={`block ${field.wide ? "sm:col-span-2" : ""}`}>{label}<div className="mt-1.5">{control}</div></label>;
  const str = typeof value === "string" ? value : "";
  // Empty optional text is stored as undefined so it disappears from the page instead of rendering blank.
  const setText = (v: string) => onChange(v === "" ? undefined : v);

  switch (field.type) {
    case "text":
      return wrap(<input className={inputCls} value={str} placeholder={field.placeholder} onChange={(e) => setText(e.target.value)} />);
    case "textarea":
      return wrap(<textarea rows={4} className={`${inputCls} resize-y`} value={str} placeholder={field.placeholder} onChange={(e) => setText(e.target.value)} />);
    case "number":
      return wrap(<input type="number" className={inputCls} value={typeof value === "number" ? value : ""} onChange={(e) => onChange(e.target.value === "" ? 0 : Number(e.target.value))} />);
    case "checkbox":
      return (
        <label className="flex items-center gap-3 self-end py-2 text-sm text-ink">
          <input type="checkbox" className="size-4 accent-[var(--accent)]" checked={Boolean(value)} onChange={(e) => onChange(e.target.checked || undefined)} />
          {field.label}
          {field.hint && <span className="text-ink-3">{field.hint}</span>}
        </label>
      );
    case "lines": {
      const lines = Array.isArray(value) ? (value as string[]) : [];
      return wrap(
        <textarea rows={Math.max(3, lines.length + 1)} className={`${inputCls} resize-y`} value={lines.join("\n")} placeholder="One per line"
          onChange={(e) => onChange(e.target.value.split("\n").map((l) => l.trim()).filter(Boolean))} />,
      );
    }
    case "facts": {
      const facts = Array.isArray(value) ? (value as { label: string; value: string }[]) : [];
      return wrap(
        <textarea rows={Math.max(2, facts.length + 1)} className={`${inputCls} resize-y`} value={facts.map((f) => `${f.label}: ${f.value}`).join("\n")} placeholder="Label: Value (one per line)"
          onChange={(e) => {
            const out = e.target.value.split("\n").map((l) => l.trim()).filter(Boolean).map((l) => {
              const i = l.indexOf(":");
              return i > 0 ? { label: l.slice(0, i).trim(), value: l.slice(i + 1).trim() } : { label: l, value: "" };
            });
            onChange(out.length ? out : undefined);
          }} />,
      );
    }
    case "color":
      return wrap(
        <div className="flex items-center gap-2">
          <input type="color" className="h-10 w-12 cursor-pointer rounded border border-line-2 bg-bg" value={str || "#ffffff"} onChange={(e) => onChange(e.target.value)} />
          <input className={inputCls} value={str} placeholder="#ffffff (default white)" onChange={(e) => setText(e.target.value)} />
        </div>,
      );
    case "image":
      return wrap(<ImageField value={str ? { src: str, width: 0, height: 0 } : undefined} onChange={(img) => onChange(img?.src)} maxDim={800} />);
    case "image-dims":
      return wrap(<ImageField value={value as Img | undefined} onChange={onChange} withDims maxDim={1600} />);
    case "photos":
      return <div className="sm:col-span-2">{label}<div className="mt-1.5"><PhotosField value={(value as Photo[] | undefined) ?? []} onChange={(v) => onChange(v.length ? v : undefined)} /></div></div>;
  }
}

/** Shows the current image; upload a new file or type a path such as /team/name.jpg. */
function ImageField({ value, onChange, withDims, maxDim }: { value?: Img; onChange: (v: Img | undefined) => void; withDims?: boolean; maxDim: number }) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function onFile(file?: File) {
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      onChange(await uploadImage(file, maxDim));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setBusy(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  return (
    <div className="flex gap-3">
      <div className="grid size-20 shrink-0 place-items-center overflow-hidden rounded-lg border border-line-2 bg-white/5">
        {/* eslint-disable-next-line @next/next/no-img-element -- admin preview of arbitrary paths */}
        {value?.src ? <img src={value.src} alt="" className="size-full object-contain" /> : <span className="text-xs text-ink-3">None</span>}
      </div>
      <div className="min-w-0 flex-1 space-y-2">
        <div className="flex gap-2">
          <input className={inputCls} value={value?.src ?? ""} placeholder="/folder/image.jpg"
            onChange={(e) => onChange(e.target.value ? { src: e.target.value, width: value?.width ?? 0, height: value?.height ?? 0 } : undefined)} />
          <button type="button" disabled={busy} onClick={() => fileRef.current?.click()}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-accent px-3 text-sm font-semibold text-on-accent disabled:opacity-60">
            {busy ? <Loader2 size={16} className="animate-spin" /> : <ImageUp size={16} />} Upload
          </button>
          <input ref={fileRef} type="file" accept="image/*" hidden onChange={(e) => onFile(e.target.files?.[0])} />
        </div>
        {withDims && value?.src && (
          <div className="flex items-center gap-2 text-xs text-ink-3">
            Size
            <input type="number" className={`${inputCls} w-24 py-1.5`} value={value.width || ""} onChange={(e) => onChange({ ...value, width: Number(e.target.value) })} />×
            <input type="number" className={`${inputCls} w-24 py-1.5`} value={value.height || ""} onChange={(e) => onChange({ ...value, height: Number(e.target.value) })} />
            px (filled in automatically on upload)
          </div>
        )}
        {error && <p className="text-xs text-red-400">{error}</p>}
      </div>
    </div>
  );
}

/** Several photos: pick many files at once, then caption, reorder or remove them. */
function PhotosField({ value, onChange }: { value: Photo[]; onChange: (v: Photo[]) => void }) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [progress, setProgress] = useState("");
  const [error, setError] = useState("");

  async function onFiles(files: FileList | null) {
    if (!files?.length) return;
    setError("");
    const added: Photo[] = [];
    const list = [...files];
    for (const [i, file] of list.entries()) {
      setProgress(`Uploading ${i + 1} of ${list.length}…`);
      try {
        added.push(await uploadImage(file, 1600));
      } catch (e) {
        setError(`${file.name}: ${e instanceof Error ? e.message : "upload failed"}`);
      }
    }
    onChange([...value, ...added]);
    setProgress("");
    if (fileRef.current) fileRef.current.value = "";
  }
  const move = (i: number, d: -1 | 1) => {
    const out = [...value];
    [out[i], out[i + d]] = [out[i + d], out[i]];
    onChange(out);
  };

  return (
    <div>
      {value.length > 0 && (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {value.map((p, i) => (
            <li key={`${p.src}-${i}`} className="overflow-hidden rounded-lg border border-line-2 bg-white/5">
              {/* eslint-disable-next-line @next/next/no-img-element -- admin preview */}
              <img src={p.src} alt="" className="aspect-[4/3] w-full object-cover" />
              <div className="space-y-2 p-2">
                <input className={`${inputCls} py-1.5 text-xs`} value={p.caption ?? ""} placeholder="Caption (optional)"
                  onChange={(e) => onChange(value.map((q, j) => (j === i ? { ...q, caption: e.target.value || undefined } : q)))} />
                <div className="flex justify-between">
                  <span className="flex gap-1">
                    <button type="button" aria-label="Move left" disabled={i === 0} onClick={() => move(i, -1)} className="grid size-7 place-items-center rounded text-ink-2 hover:bg-white/10 disabled:opacity-30"><ArrowLeft size={14} /></button>
                    <button type="button" aria-label="Move right" disabled={i === value.length - 1} onClick={() => move(i, 1)} className="grid size-7 place-items-center rounded text-ink-2 hover:bg-white/10 disabled:opacity-30"><ArrowRight size={14} /></button>
                  </span>
                  <button type="button" aria-label="Remove photo" onClick={() => onChange(value.filter((_, j) => j !== i))} className="grid size-7 place-items-center rounded text-ink-2 hover:bg-white/10 hover:text-red-400"><X size={14} /></button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button type="button" disabled={!!progress} onClick={() => fileRef.current?.click()}
          className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3 py-2 text-sm font-semibold text-on-accent disabled:opacity-60">
          {progress ? <Loader2 size={16} className="animate-spin" /> : <ImagePlus size={16} />} {progress || "Add photos"}
        </button>
        <span className="text-xs text-ink-3">You can select several at once. Remember to Save.</span>
        <input ref={fileRef} type="file" accept="image/*" multiple hidden onChange={(e) => onFiles(e.target.files)} />
      </div>
      {error && <p className="mt-2 text-xs text-red-400">{error}</p>}
    </div>
  );
}

const MAX_B64 = 900_000; // keeps each image document under Firestore's 1 MiB limit

/** Resizes and compresses in the browser, stores the image in Firestore images/{id}, and returns its /api/img URL. */
export async function uploadImage(file: File, maxDim: number): Promise<Img> {
  if (!file.type.startsWith("image/")) throw new Error("Please choose an image file.");
  const bmp = await createImageBitmap(file);
  let scale = Math.min(1, maxDim / Math.max(bmp.width, bmp.height));
  let quality = 0.85;
  let data = "";
  let type = "image/webp";
  let w = 0;
  let h = 0;
  for (let attempt = 0; attempt < 10; attempt++) {
    w = Math.max(1, Math.round(bmp.width * scale));
    h = Math.max(1, Math.round(bmp.height * scale));
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    canvas.getContext("2d")!.drawImage(bmp, 0, 0, w, h);
    let url = canvas.toDataURL("image/webp", quality);
    type = "image/webp";
    if (!url.startsWith("data:image/webp")) {
      // Browsers without WebP encoding: PNG keeps transparency (logos); fall back to JPEG if it is too big.
      url = canvas.toDataURL("image/png");
      type = "image/png";
      if (url.length - url.indexOf(",") > MAX_B64) {
        url = canvas.toDataURL("image/jpeg", quality);
        type = "image/jpeg";
      }
    }
    data = url.slice(url.indexOf(",") + 1);
    if (data.length <= MAX_B64) break;
    if (quality > 0.6) quality -= 0.1;
    else scale *= 0.8;
  }
  if (data.length > MAX_B64) throw new Error("That image is too large even after compressing. Try a smaller one.");
  const id = crypto.randomUUID().replace(/-/g, "").slice(0, 24);
  await setDoc(doc(fb().db, "images", id), { data, type, width: w, height: h, createdAt: serverTimestamp() });
  return { src: `/api/img/${id}`, width: w, height: h };
}
