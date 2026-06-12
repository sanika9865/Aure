"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function addToCart(productId: string) {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims;

  const userId = claims?.sub;
  if (!userId) return { ok: false, requiresAuth: true, message: "Sign in first." };

  const { data: existing, error: readError } = await supabase
    .from("cart_items")
    .select("id, quantity")
    .eq("user_id", userId)
    .eq("product_id", productId)
    .maybeSingle();

  if (readError) return { ok: false, message: readError.message };

  const result = existing
    ? await supabase
        .from("cart_items")
        .update({
          quantity: Math.min(existing.quantity + 1, 99),
          updated_at: new Date().toISOString(),
        })
        .eq("id", existing.id)
    : await supabase.from("cart_items").insert({
        user_id: userId,
        product_id: productId,
        quantity: 1,
      });

  if (result.error) return { ok: false, message: result.error.message };

  revalidatePath("/cart");
  revalidatePath("/account");
  return { ok: true, message: "Added to bag." };
}

export async function updateCartItem(formData: FormData) {
  const id = Number(formData.get("id"));
  const quantity = Number(formData.get("quantity"));
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims;

  if (!claims?.sub) redirect("/auth/login");

  if (!Number.isInteger(id) || !Number.isInteger(quantity)) return;

  if (quantity <= 0) {
    await supabase.from("cart_items").delete().eq("id", id);
  } else {
    await supabase
      .from("cart_items")
      .update({
        quantity: Math.min(quantity, 99),
        updated_at: new Date().toISOString(),
      })
      .eq("id", id);
  }

  revalidatePath("/cart");
  revalidatePath("/account");
}

export async function removeCartItem(formData: FormData) {
  const id = Number(formData.get("id"));
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims;

  if (!claims?.sub) redirect("/auth/login");
  if (!Number.isInteger(id)) return;

  await supabase.from("cart_items").delete().eq("id", id);
  revalidatePath("/cart");
  revalidatePath("/account");
}
