import Link from "next/link";
import { ArrowLeft, LockKeyhole, PackageCheck, ShieldCheck } from "lucide-react";

export default function CheckoutPage() {
  return (
    <main className="checkoutPage">
      <header className="checkoutHeader">
        <Link className="siteLogo" href="/">AURE</Link>
        <span><LockKeyhole size={15} /> Secure checkout</span>
      </header>
      <div className="checkoutGrid">
        <section className="checkoutForm">
          <Link href="/cart"><ArrowLeft size={16} /> Back to bag</Link>
          <span className="sectionLabel">Checkout</span>
          <h1>Where should it go?</h1>
          <form>
            <div className="checkoutStep"><span>1</span><strong>Contact</strong></div>
            <div className="fieldGrid">
              <label className="wide">Email<input type="email" placeholder="you@example.com" /></label>
            </div>
            <div className="checkoutStep"><span>2</span><strong>Delivery</strong></div>
            <div className="fieldGrid">
              <label>First name<input /></label><label>Last name<input /></label>
              <label className="wide">Address<input /></label>
              <label>City<input /></label><label>Postal code<input /></label>
            </div>
            <button type="button" className="checkoutButton">Continue to payment</button>
          </form>
        </section>
        <aside className="checkoutSummary">
          <span className="sectionLabel">Order summary</span>
          <h2>Your Aure edit</h2>
          <div className="checkoutPlaceholder"><PackageCheck size={24} /><span>Your bag items appear here.</span></div>
          <div className="checkoutTotal"><span>Estimated total</span><strong>Calculated at next step</strong></div>
          <p><ShieldCheck size={16} /> Payments are encrypted and securely processed.</p>
        </aside>
      </div>
    </main>
  );
}
