"use client";

import { createContext, useContext, type ReactNode } from "react";
import { defaultContent, type Content } from "@/lib/data";

const ContentContext = createContext<Content>(defaultContent);

/** Hands the live content (loaded on the server in the root layout) to client components. */
export function ContentProvider({ value, children }: { value: Content; children: ReactNode }) {
  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}

export const useContent = () => useContext(ContentContext);
