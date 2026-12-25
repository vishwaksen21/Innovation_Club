import type { Metadata } from "next";
import { AdminApp } from "@/components/admin/admin-app";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };

export default function AdminPage() {
  return (
    <section className="on-dark min-h-svh bg-black pt-[110px] pb-20">
      <div className="shell">
        <AdminApp />
      </div>
    </section>
  );
}
