import Link from "next/link";
import { redirect } from "next/navigation";
import {
  ArrowLeft,
  Check,
  LogOut,
  Mail,
  Phone,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  UserRound,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { logout } from "@/app/auth/actions";
import { updateProfile } from "@/app/account/actions";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function AccountPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; message?: string }>;
}) {
  const params = await searchParams;
  const supabase = await createClient();
  const { data: claimsData } = await supabase.auth.getClaims();
  const claims = claimsData?.claims;

  const userId = claims?.sub;
  if (!userId) redirect("/auth/login");

  const [{ data: profile }, { count: cartCount }] = await Promise.all([
    supabase.from("profiles").select("*").eq("id", userId).single(),
    supabase
      .from("cart_items")
      .select("*", { count: "exact", head: true })
      .eq("user_id", userId),
  ]);

  const fullName = profile?.full_name || "Aure member";
  const initials = fullName
    .split(" ")
    .slice(0, 2)
    .map((part: string) => part.charAt(0))
    .join("")
    .toUpperCase();
  const joinedYear = profile?.created_at
    ? new Date(profile.created_at).getFullYear()
    : new Date().getFullYear();

  return (
    <main className="premiumSite profilePage">
      <SiteHeader />

      <section className="profileHero">
        <div className="profileHeroInner">
          <Link className="profileBackLink" href="/">
            <ArrowLeft size={17} /> Store
          </Link>
          <div className="profileIdentity">
            <div className="profileAvatar" aria-hidden="true">
              {initials}
              <span>
                <Check size={16} strokeWidth={3} />
              </span>
            </div>
            <div>
              <span className="profileKicker">
                <Sparkles size={15} /> Aure member
              </span>
              <h1>{fullName}</h1>
              <p>{String(claims.email ?? "")}</p>
            </div>
          </div>
          <div className="profileHeroMark">A</div>
          <form action={logout} className="profileLogout">
            <button type="submit"><LogOut size={16} /> Sign out</button>
          </form>
        </div>
      </section>

      <section className="profileWorkspace">
        {params.error && <p className="formNotice error">{params.error}</p>}
        {params.message && <p className="formNotice">{params.message}</p>}

        <aside className="profileSummary">
          <div className="summaryIntro">
            <span className="eyebrow">Overview</span>
            <h2>Your Aure space.</h2>
          </div>
          <div className="profileStats">
            <Link className="profileStat cobalt" href="/cart">
              <ShoppingBag size={21} />
              <strong>{cartCount ?? 0}</strong>
              <span>Bag items</span>
            </Link>
            <div className="profileStat yellow">
              <ShieldCheck size={21} />
              <strong>Active</strong>
              <span>Account</span>
            </div>
            <div className="profileStat mint">
              <Sparkles size={21} />
              <strong>{joinedYear}</strong>
              <span>Joined</span>
            </div>
          </div>
        </aside>

        <div className="profileDetails">
          <div className="profileSectionHeading">
            <div>
              <span className="eyebrow">Personal details</span>
              <h2>Make it yours.</h2>
            </div>
            <UserRound size={24} />
          </div>

          <form action={updateProfile} className="profileForm profileFormVibrant">
            <label className="profileField wide">
              <span>Full name</span>
              <div>
                <UserRound size={18} />
                <input
                  name="fullName"
                  defaultValue={profile?.full_name ?? ""}
                  required
                />
              </div>
            </label>
            <label className="profileField">
              <span>Email</span>
              <div>
                <Mail size={18} />
                <input value={String(claims.email ?? "")} disabled />
              </div>
            </label>
            <label className="profileField">
              <span>Phone</span>
              <div>
                <Phone size={18} />
                <input
                  name="phone"
                  type="tel"
                  defaultValue={profile?.phone ?? ""}
                  placeholder="+91"
                />
              </div>
            </label>
            <div className="profileFormFooter">
              <span>Changes sync securely to your account.</span>
              <button className="profileSaveButton" type="submit">
                Save changes
              </button>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}
