"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged, sendPasswordResetEmail, signInWithEmailAndPassword, signOut, type User } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { KeyRound, Loader2, LogIn, ShieldAlert } from "lucide-react";
import { fb, firebaseEnabled } from "@/lib/firebase";
import { Dashboard } from "./dashboard";
import { inputCls } from "./fields";

/** Gate: Firebase sign-in, then an admins/{email} document must exist for this account. */
export function AdminApp() {
  const [user, setUser] = useState<User | null | undefined>(undefined);
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);

  useEffect(() => {
    if (!firebaseEnabled) return;
    const { auth, db } = fb();
    return onAuthStateChanged(auth, async (u) => {
      setIsAdmin(null);
      setUser(u);
      if (!u?.email) return;
      try {
        setIsAdmin((await getDoc(doc(db, "admins", u.email.toLowerCase()))).exists());
      } catch {
        setIsAdmin(false);
      }
    });
  }, []);

  if (!firebaseEnabled) return <Notice title="Admin is not set up yet">Add the Firebase environment variables (see ADMIN.md in the repository), then redeploy.</Notice>;
  if (user === undefined || (user && isAdmin === null)) return <p className="flex items-center gap-2 text-ink-2"><Loader2 className="animate-spin" size={18} /> Loading…</p>;
  if (!user) return <Login />;
  if (!isAdmin)
    return (
      <Notice title="This account is not an admin" icon={<ShieldAlert className="text-accent" />}>
        Signed in as {user.email}. Ask an existing admin to add this email to the admins list.
        <button onClick={() => signOut(fb().auth)} className="mt-5 block rounded-full border border-line-2 px-5 py-2 text-sm text-white hover:border-accent">Sign out</button>
      </Notice>
    );
  return <Dashboard user={user} />;
}

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    try {
      await signInWithEmailAndPassword(fb().auth, email.trim(), password);
    } catch {
      setMsg({ ok: false, text: "Wrong email or password." });
    } finally {
      setBusy(false);
    }
  }
  async function reset() {
    if (!email.trim()) return setMsg({ ok: false, text: "Enter your email first, then click “Forgot password”." });
    try {
      await sendPasswordResetEmail(fb().auth, email.trim());
    } finally {
      // Same message either way, so the form doesn't reveal which emails have accounts.
      setMsg({ ok: true, text: "If that email has an admin account, a reset link is on its way." });
    }
  }

  return (
    <form onSubmit={submit} className="mx-auto max-w-md rounded-[20px] border border-line bg-card p-8">
      <KeyRound className="text-accent" size={32} />
      <h1 className="heading mt-4 text-5xl">Admin Login</h1>
      <p className="mt-2 text-sm text-ink-2">Sign in to edit the team, events, sponsors, editions and site text.</p>
      <label className="mt-6 block">
        <span className="label">Email</span>
        <input type="email" required autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} className={`${inputCls} mt-2`} />
      </label>
      <label className="mt-4 block">
        <span className="label">Password</span>
        <input type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className={`${inputCls} mt-2`} />
      </label>
      {msg && <p className={`mt-4 text-sm ${msg.ok ? "text-green" : "text-red-400"}`}>{msg.text}</p>}
      <button disabled={busy} className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-accent font-bold text-on-accent disabled:opacity-60">
        {busy ? <Loader2 className="animate-spin" size={18} /> : <LogIn size={18} />} Sign in
      </button>
      <button type="button" onClick={reset} className="mt-3 w-full text-center text-sm text-ink-3 hover:text-accent">Forgot password?</button>
    </form>
  );
}

function Notice({ title, icon, children }: { title: string; icon?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-lg rounded-[20px] border border-line bg-card p-8">
      {icon}
      <h1 className="heading mt-2 text-4xl">{title}</h1>
      <div className="mt-3 text-ink-2">{children}</div>
    </div>
  );
}
