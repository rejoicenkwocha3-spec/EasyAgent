import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { supabaseServer } from "@/lib/supabase/server";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  let loggedIn = false;
  try { const sb = await supabaseServer(); const { data } = await sb.auth.getUser(); loggedIn = !!data.user; } catch { /* env not configured */ }
  return (<><Header loggedIn={loggedIn} /><main>{children}</main><Footer /></>);
}
