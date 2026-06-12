"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

function authError(path: string, message: string): never {
  redirect(`${path}?error=${encodeURIComponent(message)}`);
}

function friendlyAuthError(message: string) {
  const normalized = message.toLowerCase();

  if (normalized.includes("email rate limit")) {
    return "Too many confirmation emails were requested. Wait about one hour, then try once more.";
  }

  if (normalized.includes("user already registered")) {
    return "An account already exists for this email. Sign in instead.";
  }

  if (normalized.includes("invalid login credentials")) {
    return "The email or password is incorrect.";
  }

  return message;
}

export async function login(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    authError("/auth/login", "Enter your email and password.");
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) authError("/auth/login", friendlyAuthError(error.message));
  redirect("/account");
}

export async function signup(formData: FormData) {
  const fullName = String(formData.get("fullName") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!fullName || !email || password.length < 8) {
    authError(
      "/auth/signup",
      "Add your name and use a password with at least 8 characters.",
    );
  }

  const origin = (await headers()).get("origin") ?? "";
  const supabase = await createClient();
  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: fullName },
      emailRedirectTo: `${origin}/auth/callback`,
    },
  });

  if (error) authError("/auth/signup", friendlyAuthError(error.message));
  redirect("/auth/login?message=Check your email to confirm your account.");
}

export async function loginWithGoogle() {
  const origin = (await headers()).get("origin") ?? "";
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: `${origin}/auth/callback?next=/account` },
  });

  if (error || !data.url) {
    authError(
      "/auth/login",
      friendlyAuthError(error?.message ?? "Could not start Google login."),
    );
  }

  redirect(data.url);
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}
