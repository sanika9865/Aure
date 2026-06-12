import Link from "next/link";
import { Check, Circle, PackageCheck, Truck } from "lucide-react";
import { SiteHeader } from "@/components/site-header";

export default function OrdersPage() {
  return (
    <main className="premiumSite">
      <SiteHeader />
      <section className="trackingPage">
        <span className="sectionLabel">Order tracking</span>
        <h1>On its way.</h1>
        <p>Order AURE-2408 · Estimated arrival June 16</p>
        <div className="trackingTimeline">
          <div className="complete"><span><Check size={16} /></span><strong>Confirmed</strong><small>Order received</small></div>
          <div className="complete"><span><PackageCheck size={17} /></span><strong>Prepared</strong><small>Carefully packed</small></div>
          <div className="active"><span><Truck size={17} /></span><strong>In transit</strong><small>With our delivery partner</small></div>
          <div><span><Circle size={14} /></span><strong>Delivered</strong><small>Arriving soon</small></div>
        </div>
        <Link className="heroButton dark" href="/">Continue shopping</Link>
      </section>
    </main>
  );
}
