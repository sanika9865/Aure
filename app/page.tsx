"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Heart,
  Menu,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  Star,
} from "lucide-react";

const products = [
  {
    name: "Arc Tote",
    price: "$148",
    tag: "New",
    image:
      "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=900&q=85",
    tone: "#f4efe7",
  },
  {
    name: "Linen Set",
    price: "$92",
    tag: "Soft",
    image:
      "https://images.unsplash.com/photo-1582211594533-268f4f1edcb9?auto=format&fit=crop&w=900&q=85",
    tone: "#eaf0ee",
  },
  {
    name: "Rim Glasses",
    price: "$76",
    tag: "Best",
    image:
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=85",
    tone: "#edf2f7",
  },
  {
    name: "Ceramic Duo",
    price: "$64",
    tag: "Calm",
    image:
      "https://images.unsplash.com/photo-1579783901586-d88db74b4fe4?auto=format&fit=crop&w=900&q=85",
    tone: "#f5eeee",
  },
];

const categories = [
  {
    title: "Wear",
    image:
      "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Carry",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Live",
    image:
      "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=900&q=85",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

function MotionSection({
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
      className={className}
      id={id}
      initial={reduceMotion ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      variants={fadeUp}
    >
      {children}
    </motion.section>
  );
}

export default function Home() {
  const reduceMotion = useReducedMotion();
  const [cartCount, setCartCount] = useState(1);
  const [bagItem, setBagItem] = useState(products[0]);

  const addToBag = (product: (typeof products)[number]) => {
    setBagItem(product);
    setCartCount((count) => count + 1);
  };

  return (
    <main>
      <nav className="nav" aria-label="Main navigation">
        <a className="brand" href="#">
          Aure
        </a>
        <div className="navLinks">
          <a href="#shop">Shop</a>
          <a href="#story">Story</a>
          <a href="#journal">Journal</a>
        </div>
        <div className="navActions">
          <button aria-label="Search">
            <Search size={18} />
          </button>
          <button aria-label="Cart">
            <ShoppingBag size={18} />
            <span className="cartBadge">{cartCount}</span>
          </button>
          <button className="menuButton" aria-label="Menu">
            <Menu size={18} />
          </button>
        </div>
      </nav>

      <header className="hero">
        <motion.div
          className="heroCopy"
          initial={reduceMotion ? false : { opacity: 0, y: 26 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="eyebrow">
            <Sparkles size={15} /> Spring edit
          </span>
          <h1>Modern goods. Quiet luxury.</h1>
          <p>Essentials with softer shapes, richer textures, and less noise.</p>
          <div className="heroActions">
            <a className="primaryLink" href="#shop">
              Shop edit <ArrowRight size={17} />
            </a>
            <a className="textLink" href="#story">
              Explore
            </a>
          </div>
        </motion.div>

        <motion.div
          className="heroVisual"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <img
            src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1400&q=85"
            alt="Minimal fashion editorial"
          />
          <div className="floatingPanel">
            <span>Featured</span>
            <strong>Atelier Coat</strong>
            <small>$240</small>
          </div>
        </motion.div>
      </header>

      <MotionSection className="metrics" id="story">
        <div>
          <strong>4.9</strong>
          <span>Rated</span>
        </div>
        <div>
          <strong>24h</strong>
          <span>Dispatch</span>
        </div>
        <div>
          <strong>12k</strong>
          <span>Clients</span>
        </div>
        <div>
          <strong>Eco</strong>
          <span>Materials</span>
        </div>
      </MotionSection>

      <MotionSection className="sectionHead" id="shop">
        <span className="eyebrow">Curated</span>
        <h2>Shop the edit</h2>
      </MotionSection>

      <section className="productGrid" aria-label="Products">
        {products.map((product, index) => (
          <motion.article
            className="productCard"
            key={product.name}
            style={{ background: product.tone }}
            initial={reduceMotion ? false : { opacity: 0, y: 28 }}
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            variants={{ show: { opacity: 1, y: 0 } }}
            transition={{
              duration: 0.65,
              delay: index * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="productTop">
              <span>{product.tag}</span>
              <button aria-label={`Save ${product.name}`}>
                <Heart size={17} />
              </button>
            </div>
            <img src={product.image} alt={product.name} />
            <div className="productInfo">
              <div>
                <h3>{product.name}</h3>
                <p>{product.price}</p>
              </div>
              <button
                aria-label={`Add ${product.name} to cart`}
                onClick={() => addToBag(product)}
              >
                <Plus size={18} />
              </button>
            </div>
          </motion.article>
        ))}
      </section>

      <MotionSection className="showcase">
        <div className="showcaseImage">
          <img
            src="https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=85"
            alt="Editorial shopping look"
          />
        </div>
        <div className="showcaseCopy">
          <span className="eyebrow">
            <BadgeCheck size={15} /> Made better
          </span>
          <h2>Built for daily rituals.</h2>
          <p>Clean lines, lasting fabrics, considered packaging.</p>
          <a className="primaryLink dark" href="#journal">
            View drop <ArrowRight size={17} />
          </a>
        </div>
      </MotionSection>

      <section className="categoryGrid" aria-label="Categories">
        {categories.map((category) => (
          <MotionSection className="categoryCard" key={category.title}>
            <img src={category.image} alt={category.title} />
            <div>
              <h3>{category.title}</h3>
              <ArrowRight size={19} />
            </div>
          </MotionSection>
        ))}
      </section>

      <MotionSection className="checkoutPreview" id="journal">
        <div className="bagPanel">
          <div className="bagHeader">
            <ShoppingBag size={19} />
            <span>Bag</span>
          </div>
          <div className="bagItem">
            <img src={bagItem.image} alt={bagItem.name} />
            <div>
              <strong>{bagItem.name}</strong>
              <span>{bagItem.price}</span>
            </div>
            <div className="stepper">
              <Minus size={14} />
              <span>{cartCount}</span>
              <Plus size={14} />
            </div>
          </div>
          <div className="bagTotal">
            <span>Total</span>
            <strong>{bagItem.price}</strong>
          </div>
        </div>
        <div className="quotePanel">
          <div className="stars" aria-label="Five star rating">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star key={index} size={16} fill="currentColor" />
            ))}
          </div>
          <h2>Premium, fast, polished.</h2>
          <p>A complete ecommerce concept ready for portfolio presentation.</p>
        </div>
      </MotionSection>

      <footer>
        <a className="brand" href="#">
          Aure
        </a>
        <span>2026</span>
        <a href="#shop">Shop now</a>
      </footer>
    </main>
  );
}
