import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { removeCartItem, updateCartItem } from "@/app/cart/actions";
import { createClient } from "@/lib/supabase/server";
import { SiteHeader } from "@/components/site-header";
import { ProductCard } from "@/components/product-card";
import { formatPrice, products } from "@/lib/products";

export const dynamic = "force-dynamic";

type Product = {
  id: string;
  name: string;
  price: number;
  image_url: string | null;
};

type CartItem = {
  id: number;
  quantity: number;
  products: Product | null;
};

export default async function CartPage() {
  const supabase = await createClient();
  const { data: claimsData } = await supabase.auth.getClaims();
  const claims = claimsData?.claims;

  const userId = claims?.sub;
  if (!userId) redirect("/auth/login?message=Sign in to view your bag.");

  const { data, error } = await supabase
    .from("cart_items")
    .select(
      "id, quantity, products ( id, name, price, image_url )",
    )
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  const items = (data ?? []) as unknown as CartItem[];
  const total = items.reduce(
    (sum, item) => sum + Number(item.products?.price ?? 0) * item.quantity,
    0,
  );

  return (
    <main className="premiumSite cartPremium">
      <SiteHeader />

      <section className="cartPage">
        <Link className="backLink inline" href="/#shop">
          <ArrowLeft size={17} /> Continue shopping
        </Link>
        <div className="cartTitle">
          <span className="eyebrow">Your edit</span>
          <h1>Shopping bag.</h1>
          <span>{items.length} items</span>
        </div>

        {error && <p className="formNotice error">{error.message}</p>}

        {items.length === 0 ? (
          <div className="emptyState">
            <span className="emptyStateIcon"><ShoppingBag size={28} /></span>
            <span className="sectionLabel">Your edit awaits</span>
            <h2>Nothing here yet.</h2>
            <p>Discover considered pieces designed to live beautifully with you.</p>
            <Link className="primaryLink" href="/#shop">
              Explore the collection
            </Link>
          </div>
        ) : (
          <div className="cartLayout">
            <div className="cartList">
              {items.map((item) => {
                const product = item.products;
                if (!product) return null;

                return (
                  <article className="cartRow" key={item.id}>
                    <img
                      src={product.image_url ?? ""}
                      alt={product.name}
                    />
                    <div className="cartProduct">
                      <h2>{product.name}</h2>
                      <span>{formatPrice(Number(product.price))}</span>
                    </div>
                    <div className="cartControls">
                      <form action={updateCartItem}>
                        <input name="id" type="hidden" value={item.id} />
                        <input
                          name="quantity"
                          type="hidden"
                          value={item.quantity - 1}
                        />
                        <button aria-label={`Decrease ${product.name}`}>
                          <Minus size={15} />
                        </button>
                      </form>
                      <span>{item.quantity}</span>
                      <form action={updateCartItem}>
                        <input name="id" type="hidden" value={item.id} />
                        <input
                          name="quantity"
                          type="hidden"
                          value={item.quantity + 1}
                        />
                        <button aria-label={`Increase ${product.name}`}>
                          <Plus size={15} />
                        </button>
                      </form>
                    </div>
                    <strong>
                      {formatPrice(Number(product.price) * item.quantity)}
                    </strong>
                    <form action={removeCartItem}>
                      <input name="id" type="hidden" value={item.id} />
                      <button
                        className="removeButton"
                        aria-label={`Remove ${product.name}`}
                      >
                        <Trash2 size={17} />
                      </button>
                    </form>
                  </article>
                );
              })}
            </div>

            <aside className="cartSummary">
              <span className="eyebrow">Summary</span>
              <div>
                <span>Subtotal</span>
                <strong>{formatPrice(total)}</strong>
              </div>
              <div>
                <span>Shipping</span>
                <strong>Complimentary</strong>
              </div>
              <div className="cartGrandTotal">
                <span>Total</span>
                <strong>{formatPrice(total)}</strong>
              </div>
              <Link className="formButton" href="/checkout">Checkout securely</Link>
              <small>Checkout integration is the next step.</small>
              <div className="cartTrust"><span>Secure checkout</span><span>30-day returns</span></div>
            </aside>
          </div>
        )}
      </section>
      <section className="productSection cartRecommendations">
        <div className="sectionHeading">
          <div><span className="sectionLabel">Complete your edit</span><h2>Consider these too</h2></div>
        </div>
        <div className="premiumProductGrid three">
          {products.slice(0, 3).map((product) => <ProductCard product={product} key={product.id} />)}
        </div>
      </section>
    </main>
  );
}
