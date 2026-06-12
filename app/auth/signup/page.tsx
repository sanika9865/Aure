import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { signup } from "@/app/auth/actions";

export default async function SignupPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <main className="premiumAuth">
      <section className="authEditorial signupEditorial">
        <Image
          src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1400&q=90"
          alt="Aure studio collection"
          fill
          priority
          sizes="50vw"
        />
        <div><span>Private access</span><h2>Find your forever pieces.</h2><p>Join Aure for saved edits, seamless checkout, and early access.</p></div>
      </section>
      <section className="premiumAuthPanel">
        <Link className="authBack" href="/">
          <ArrowLeft size={17} /> Store
        </Link>
        <Link className="brand" href="/">
          AURE
        </Link>
        <div className="authHeading">
          <span className="eyebrow">Your collection</span>
          <h1>Join Aure.</h1>
        </div>

        {error && <p className="formNotice error">{error}</p>}

        <form action={signup} className="authForm">
          <label>
            Full name
            <input name="fullName" autoComplete="name" required />
          </label>
          <label>
            Email
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <label>
            Password
            <input
              name="password"
              type="password"
              autoComplete="new-password"
              minLength={8}
              required
            />
          </label>
          <button className="formButton" type="submit">
            Create account
          </button>
        </form>

        <p className="authSwitch">
          Already a member? <Link href="/auth/login">Sign in</Link>
        </p>
      </section>
    </main>
  );
}
