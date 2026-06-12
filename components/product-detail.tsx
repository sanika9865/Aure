"use client";

import Image from "next/image";
import { useState } from "react";
import {
  ChevronDown,
  Heart,
  PackageCheck,
  RotateCcw,
  ShieldCheck,
  Star,
  Truck,
  ZoomIn,
} from "lucide-react";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { formatPrice, type Product } from "@/lib/products";

export function ProductDetail({ product }: { product: Product }) {
  const [activeImage, setActiveImage] = useState(product.image);
  const [color, setColor] = useState(product.colors[0]);
  const [liked, setLiked] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  return (
    <section className="productDetail">
      <div className="productGallery">
        <div className="galleryThumbs">
          {[product.image, product.hoverImage].map((image, index) => (
            <button
              key={image}
              className={activeImage === image ? "active" : ""}
              aria-label={`View image ${index + 1}`}
              onClick={() => setActiveImage(image)}
            >
              <Image src={image} alt="" fill sizes="90px" />
            </button>
          ))}
        </div>
        <button className="galleryMain" onClick={() => setZoomed(true)} aria-label="Zoom product image">
          <Image src={activeImage} alt={product.name} fill priority sizes="(max-width: 900px) 100vw, 58vw" />
          <span><ZoomIn size={18} /> Zoom</span>
        </button>
      </div>

      <div className="productDetailCopy">
        <div className="productDetailTop">
          <span className="sectionLabel">{product.category}</span>
          <button
            className={liked ? "liked" : ""}
            aria-label="Save to wishlist"
            onClick={() => setLiked((value) => !value)}
          >
            <Heart size={20} fill={liked ? "currentColor" : "none"} />
          </button>
        </div>
        <h1>{product.name}</h1>
        <div className="detailRating">
          <div><Star size={15} fill="currentColor" /> {product.rating}</div>
          <a href="#reviews">{product.reviews} reviews</a>
        </div>
        <div className="detailPrice">
          <strong>{formatPrice(product.price)}</strong>
          {product.compareAt && <del>{formatPrice(product.compareAt)}</del>}
        </div>
        <p className="detailDescription">{product.description}</p>

        <div className="colorPicker">
          <div><strong>Color</strong><span>{color}</span></div>
          <div>
            {product.colors.map((value) => (
              <button
                key={value}
                style={{ background: value }}
                className={color === value ? "active" : ""}
                aria-label={`Select color ${value}`}
                onClick={() => setColor(value)}
              />
            ))}
          </div>
        </div>

        <div className="stockLine"><i /> In stock · ready to dispatch</div>
        <div className="detailAdd">
          <AddToCartButton
            productId={product.id}
            productName={product.name}
            label="Add to bag"
            className="detailAddButton"
          />
        </div>

        <div className="deliveryBenefits">
          <div><Truck size={19} /><span><strong>Complimentary delivery</strong>Arrives in 3–5 business days</span></div>
          <div><RotateCcw size={19} /><span><strong>30-day returns</strong>Easy, prepaid returns</span></div>
          <div><ShieldCheck size={19} /><span><strong>Two-year care</strong>Craftsmanship guarantee</span></div>
        </div>

        <details open>
          <summary>Product details <ChevronDown size={17} /></summary>
          <p>{product.details}</p>
        </details>
        <details>
          <summary>Materials & care <ChevronDown size={17} /></summary>
          <p>Thoughtfully sourced materials. Store away from direct sunlight and follow the included care guide.</p>
        </details>
      </div>

      {zoomed && (
        <div className="zoomOverlay" onClick={() => setZoomed(false)}>
          <Image src={activeImage} alt={product.name} fill sizes="100vw" />
          <span>Click anywhere to close</span>
        </div>
      )}
    </section>
  );
}
