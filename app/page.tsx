"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Globe2,
  PackageCheck,
  Quote,
  RotateCcw,
  ShieldCheck,
  Star,
} from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { SiteHeader } from "@/components/site-header";
import { products } from "@/lib/products";

const reveal = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0 },
};

function Reveal({
  children,
  className,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.section
      id={id}
      className={className}
      variants={reveal}
      initial={false}
      whileInView="show"
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.section>
  );
}

export default function Home() {
  const reduceMotion = useReducedMotion();

  return (
    <main className="premiumSite">
      <SiteHeader />

      <section className="campaignHero">
        <Image
          src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=2000&q=92"
          alt="Aure seasonal fashion collection"
          fill
          priority
          sizes="100vw"
        />
        <div className="heroShade" />
        <motion.div
          className="campaignCopy"
          initial={false}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <span>Spring / Summer 2026</span>
          <h1>Objects of quiet confidence.</h1>
          <p>Considered fashion and home pieces for the way you live now.</p>
          <div>
            <a className="heroButton light" href="#new">
              Shop new arrivals <ArrowRight size={17} />
            </a>
            <a className="heroTextLink" href="#story">Discover Aure</a>
          </div>
        </motion.div>
        <a className="scrollCue" href="#shop">Scroll to discover</a>
      </section>

      <section className="trustStrip" aria-label="Store benefits">
        <div><PackageCheck size={20} /><span><strong>Free delivery</strong>Over ₹8,000</span></div>
        <div><RotateCcw size={20} /><span><strong>Easy returns</strong>Within 30 days</span></div>
        <div><ShieldCheck size={20} /><span><strong>Secure checkout</strong>Protected payments</span></div>
        <div><Globe2 size={20} /><span><strong>Worldwide</strong>Tracked shipping</span></div>
      </section>

      <Reveal className="editorialIntro" id="shop">
        <span className="sectionLabel">The Aure edit</span>
        <h2>Less, but exceptional.</h2>
        <p>Every piece is selected for form, function, and the feeling it brings to everyday rituals.</p>
      </Reveal>

      <Reveal className="productSection" id="new">
        <div className="sectionHeading">
          <div><span className="sectionLabel">Just arrived</span><h2>New arrivals</h2></div>
          <Link href="/#shop">View collection <ArrowRight size={16} /></Link>
        </div>
        <div className="premiumProductGrid">
          {products.map((product) => <ProductCard product={product} key={product.id} />)}
        </div>
      </Reveal>

      <Reveal className="splitCampaign" id="story">
        <div className="splitCampaignImage">
          <Image
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1400&q=90"
            alt="Aure design studio editorial"
            fill
            sizes="(max-width: 900px) 100vw, 58vw"
          />
        </div>
        <div className="splitCampaignCopy">
          <span className="sectionLabel">Our philosophy</span>
          <h2>Designed to stay relevant.</h2>
          <p>We choose fewer objects, made with better materials and a point of view that outlives a season.</p>
          <ul>
            <li><Check size={16} /> Responsible materials</li>
            <li><Check size={16} /> Small-batch production</li>
            <li><Check size={16} /> Honest, lasting design</li>
          </ul>
          <Link className="textArrow" href="/#journal">Read our story <ArrowRight size={16} /></Link>
        </div>
      </Reveal>

      <Reveal className="productSection tinted" id="trending">
        <div className="sectionHeading">
          <div><span className="sectionLabel">Most wanted</span><h2>Trending now</h2></div>
          <span className="liveSignal"><i /> Updated today</span>
        </div>
        <div className="premiumProductGrid">
          {[products[2], products[0], products[3], products[1]].map((product) => (
            <ProductCard
              product={product}
              badge="Trending"
              key={`trend-${product.id}`}
            />
          ))}
        </div>
      </Reveal>

      <Reveal className="categoryStories" id="featured">
        <div className="collectionHeading">
          <span className="sectionLabel">Curated worlds</span>
          <h2>Featured collections</h2>
        </div>
        <Link href="/product/linen-set" className="categoryStory">
          <Image
            src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=90"
            alt="Aure wardrobe collection"
            fill
            sizes="(max-width: 800px) 100vw, 50vw"
          />
          <div><span>Wardrobe</span><h3>Soft structure</h3><p>Shop the edit <ArrowRight size={16} /></p></div>
        </Link>
        <Link href="/product/ceramic-duo" className="categoryStory">
          <Image
            src="https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=1200&q=90"
            alt="Aure home collection"
            fill
            sizes="(max-width: 800px) 100vw, 50vw"
          />
          <div><span>Home</span><h3>Daily rituals</h3><p>Explore objects <ArrowRight size={16} /></p></div>
        </Link>
      </Reveal>

      <Reveal className="productSection bestSellerSection" id="bestsellers">
        <div className="sectionHeading">
          <div>
            <span className="sectionLabel">Customer favorites</span>
            <h2>Best sellers</h2>
          </div>
          <Link href="/#shop">Shop all <ArrowRight size={16} /></Link>
        </div>
        <div className="premiumProductGrid">
          {[products[2], products[0], products[1], products[3]].map((product) => (
            <ProductCard
              product={product}
              badge="Best seller"
              key={`best-${product.id}`}
            />
          ))}
        </div>
      </Reveal>

      <Reveal className="testimonialSection">
        <div className="testimonialLead">
          <Quote size={32} />
          <span className="sectionLabel">Loved worldwide</span>
          <h2>Design people return to.</h2>
        </div>
        <div className="testimonials">
          {[
            ["The quality feels considered from the packaging to the final stitch.", "Maya R.", "New York"],
            ["Aure has the restraint of a gallery and the ease of my favorite shop.", "Nina K.", "London"],
            ["Fast delivery, beautiful materials, and pieces I actually use every day.", "Aisha P.", "Mumbai"],
          ].map(([quote, name, city]) => (
            <article key={name}>
              <div>{Array.from({ length: 5 }).map((_, index) => <Star key={index} size={14} fill="currentColor" />)}</div>
              <p>&ldquo;{quote}&rdquo;</p>
              <footer><strong>{name}</strong><span>{city}</span></footer>
            </article>
          ))}
        </div>
      </Reveal>

      <Reveal className="newsletter" id="newsletter">
        <div>
          <span className="sectionLabel">Aure notes</span>
          <h2>New pieces. Rarely.</h2>
          <p>Private previews, studio stories, and considered recommendations.</p>
        </div>
        <form onSubmit={(event) => event.preventDefault()}>
          <label className="srOnly" htmlFor="newsletterEmail">Email address</label>
          <input id="newsletterEmail" type="email" placeholder="Email address" required />
          <button type="submit">Join the list <ArrowRight size={16} /></button>
        </form>
      </Reveal>

      <footer className="siteFooter" id="journal">
        <div className="footerBrand">
          <Link className="siteLogo" href="/">AURE</Link>
          <p>Quietly exceptional objects for modern life.</p>
          <div><a href="#">Instagram</a><a href="#">Pinterest</a><a href="#">TikTok</a></div>
        </div>
        <div><strong>Shop</strong><a href="#new">New arrivals</a><a href="#bestsellers">Best sellers</a><a href="#trending">Trending</a><a href="/cart">Shopping bag</a></div>
        <div><strong>About</strong><a href="#story">Our story</a><a href="#journal">Journal</a><a href="#">Materials</a><a href="#">Careers</a></div>
        <div><strong>Help</strong><a href="#">Delivery</a><a href="#">Returns</a><a href="#">Contact</a><a href="#">Size guide</a></div>
        <div className="footerBottom"><span>© 2026 Aure Studio</span><span>Privacy · Terms · Accessibility</span></div>
      </footer>
    </main>
  );
}
