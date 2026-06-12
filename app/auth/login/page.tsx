import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, LogIn } from "lucide-react";
import { login, loginWithGoogle } from "@/app/auth/actions";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; message?: string }>;
}) {
  const params = await searchParams;

  return (
    <main className="premiumAuth">
      <section className="authEditorial">
        <Image
          src="https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=1400&q=90"
          alt="Aure collection"
          fill
          priority
          sizes="50vw"
        />
        <div><span>Aure members</span><h2>Your edit, remembered.</h2><p>Save pieces, manage your bag, and receive private collection previews.</p></div>
      </section>
      <section className="premiumAuthPanel">
        <Link className="authBack" href="/">
          <ArrowLeft size={17} /> Store
        </Link>
        <Link className="brand" href="/">
          AURE
        </Link>
        <div className="authHeading">
          <span className="eyebrow">Welcome back</span>
          <h1>Sign in.</h1>
        </div>

        {params.error && <p className="formNotice error">{params.error}</p>}
        {params.message && <p className="formNotice">{params.message}</p>}

        <form action={login} className="authForm">
          <label>
            Email
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <label>
            Password
            <input
              name="password"
              type="password"
              autoComplete="current-password"
              required
            />
          </label>
          <button className="formButton" type="submit">
            Sign in
          </button>
        </form>

        <div className="formDivider">
          <span>or</span>
        </div>

        <form action={loginWithGoogle}>
          <button className="secondaryButton" type="submit">
            <LogIn size={18} /> Continue with Google
          </button>
        </form>

        <p className="authSwitch">
          New here? <Link href="/auth/signup">Create account</Link>
        </p>
      </section>
    </main>
  );
}
