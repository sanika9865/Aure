import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, PackageCheck, Star } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { ProductDetail } from "@/components/product-detail";
import { SiteHeader } from "@/components/site-header";
import { formatPrice, getProduct, products } from "@/lib/products";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const product = getProduct((await params).slug);
  return product
    ? { title: `${product.name} | Aure`, description: product.description }
    : {};
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const product = getProduct((await params).slug);
  if (!product) notFound();
  const related = products.filter((item) => item.id !== product.id).slice(0, 3);

  return (
    <main className="premiumSite productPage">
      <SiteHeader />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link><span>/</span><Link href="/#shop">{product.category}</Link><span>/</span><strong>{product.name}</strong>
      </nav>
      <ProductDetail product={product} />

      <section className="bundleSection">
        <div>
          <span className="sectionLabel">Complete the edit</span>
          <h2>Frequently bought together.</h2>
        </div>
        <div className="bundleItems">
          {[product, related[0]].map((item) => (
            <article key={item.id}>
              <PackageCheck size={22} />
              <div><strong>{item.name}</strong><span>{formatPrice(item.price)}</span></div>
            </article>
          ))}
          <div className="bundleTotal">
            <span>Pair price</span>
            <strong>{formatPrice(product.price + related[0].price)}</strong>
            <button>Add both</button>
          </div>
        </div>
      </section>

      <section className="reviewSection" id="reviews">
        <div className="reviewScore">
          <span className="sectionLabel">Customer reviews</span>
          <strong>{product.rating}</strong>
          <div>{Array.from({ length: 5 }).map((_, index) => <Star key={index} size={18} fill="currentColor" />)}</div>
          <span>Based on {product.reviews} verified reviews</span>
        </div>
        <blockquote>
          “The finish is beautiful, the proportions are exactly right, and it arrived feeling genuinely special.”
          <footer>Verified Aure customer</footer>
        </blockquote>
      </section>

      <section className="productSection relatedProducts">
        <div className="sectionHeading">
          <div><span className="sectionLabel">You may also like</span><h2>Continue exploring</h2></div>
          <Link href="/#shop">View all <ArrowRight size={16} /></Link>
        </div>
        <div className="premiumProductGrid three">
          {related.map((item) => <ProductCard product={item} key={item.id} />)}
        </div>
      </section>
    </main>
  );
}
