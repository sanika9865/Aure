"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, Heart, Star, X } from "lucide-react";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { formatPrice, type Product } from "@/lib/products";

export function ProductCard({
  product,
  badge,
}: {
  product: Product;
  badge?: string;
}) {
  const [liked, setLiked] = useState(false);
  const [quickView, setQuickView] = useState(false);

  return (
    <>
      <motion.article
        className="premiumProductCard"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ y: -4 }}
      >
        <div className="productMedia">
          <Link href={`/product/${product.slug}`} aria-label={`View ${product.name}`}>
            <Image
              className="productImage primary"
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 720px) 88vw, (max-width: 1100px) 44vw, 25vw"
            />
            <Image
              className="productImage secondary"
              src={product.hoverImage}
              alt=""
              fill
              sizes="(max-width: 720px) 88vw, (max-width: 1100px) 44vw, 25vw"
            />
          </Link>
          {(badge ?? product.badge) && (
            <span className="productBadge">{badge ?? product.badge}</span>
          )}
          <motion.button
            className={`wishlistButton ${liked ? "active" : ""}`}
            aria-label={`${liked ? "Remove" : "Add"} ${product.name} ${liked ? "from" : "to"} wishlist`}
            onClick={() => setLiked((value) => !value)}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.86 }}
            animate={liked ? { scale: [1, 1.18, 1] } : { scale: 1 }}
          >
            <Heart size={18} fill={liked ? "currentColor" : "none"} />
          </motion.button>
          <button className="quickViewButton" onClick={() => setQuickView(true)}>
            <Eye size={17} /> Quick view
          </button>
        </div>
        <div className="productCardBody">
          <div className="productCardMeta">
            <span>{product.category}</span>
            <div><Star size={13} fill="currentColor" /> {product.rating}</div>
          </div>
          <Link href={`/product/${product.slug}`}>
            <h3>{product.name}</h3>
          </Link>
          <div className="productPriceRow">
            <div>
              <strong>{formatPrice(product.price)}</strong>
              {product.compareAt && <del>{formatPrice(product.compareAt)}</del>}
            </div>
            <AddToCartButton productId={product.id} productName={product.name} />
          </div>
        </div>
      </motion.article>

      {quickView && (
        <div className="overlay" onMouseDown={() => setQuickView(false)}>
          <section
            className="quickViewModal"
            role="dialog"
            aria-modal="true"
            aria-label={`Quick view ${product.name}`}
            onMouseDown={(event) => event.stopPropagation()}
          >
            <button className="modalClose" aria-label="Close quick view" onClick={() => setQuickView(false)}>
              <X size={20} />
            </button>
            <div className="quickViewImage">
              <Image src={product.image} alt={product.name} fill sizes="50vw" />
            </div>
            <div className="quickViewCopy">
              <span className="sectionLabel">{product.category}</span>
              <h2>{product.name}</h2>
              <div className="rating"><Star size={15} fill="currentColor" /> {product.rating} ({product.reviews})</div>
              <p>{product.description}</p>
              <strong>{formatPrice(product.price)}</strong>
              <div className="quickViewActions">
                <AddToCartButton productId={product.id} productName={product.name} />
                <Link href={`/product/${product.slug}`}>View details</Link>
              </div>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
