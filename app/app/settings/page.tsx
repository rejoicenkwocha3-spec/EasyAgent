import { requireUser } from "@/lib/supabase/server";
import { updateProfile, signOut } from "@/lib/actions";
export const metadata = { title: "Settings" };
export default async function Settings() {
  const { sb, user } = await requireUser(); const { data: p } = await sb.from("profiles").select("full_name,company").eq("id", user!.id).maybeSingle();
  return (<div className="mx-auto max-w-xl"><h1 className="text-5xl">Settings</h1>
    <form action={updateProfile} className="card mt-8 space-y-4 p-6"><div><label className="label">Email</label><input className="input" value={user!.email || ""} disabled /></div>
      <div><label className="label" htmlFor="name">Full name</label><input id="name" name="name" defaultValue={p?.full_name || ""} className="input" /></div>
      <div><label className="label" htmlFor="company">Company</label><input id="company" name="company" defaultValue={p?.company || ""} className="input" /></div><button className="btn btn-dark">Save changes</button></form>
    <p className="mt-6 text-sm text-muted">To change your password, use “Forgot password” on the sign-in page. To export or delete your data, email support@easyagent.ai.</p>
    <form action={signOut} className="mt-6"><button className="btn btn-ghost">Sign out</button></form></div>);
}
