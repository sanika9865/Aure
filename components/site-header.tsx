"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  UserRound,
  X,
} from "lucide-react";
import { formatPrice, products } from "@/lib/products";

export function SiteHeader() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [query, setQuery] = useState("");

  const suggestions = useMemo(() => {
    if (!query.trim()) return products.slice(0, 3);
    return products
      .filter((product) =>
        `${product.name} ${product.category}`
          .toLowerCase()
          .includes(query.toLowerCase()),
      )
      .slice(0, 4);
  }, [query]);

  return (
    <>
      <div className="announcement">
        Complimentary delivery on orders over ₹8,000
        <Link href="/#shop">Shop the edit</Link>
      </div>
      <header className="siteHeader">
        <button
          className="headerIcon mobileOnly"
          aria-label="Open menu"
          onClick={() => setMenuOpen(true)}
        >
          <Menu size={20} />
        </button>

        <Link className="siteLogo" href="/">
          AURE
        </Link>

        <nav className="desktopNav" aria-label="Primary navigation">
          <div className="megaTrigger">
            <a href="/#shop">
              Shop <ChevronDown size={14} />
            </a>
            <div className="megaMenu">
              <div>
                <span>Collection</span>
                <a href="/#new">New arrivals</a>
                <a href="/#trending">Trending</a>
                <a href="/#bestsellers">Best sellers</a>
              </div>
              <div>
                <span>Explore</span>
                <a href="/#story">Our story</a>
                <a href="/#journal">Journal</a>
                <a href="/#newsletter">Aure notes</a>
              </div>
              <Link className="megaFeature" href="/product/arc-tote">
                <span>Editor&apos;s pick</span>
                <strong>The Arc Tote</strong>
              </Link>
            </div>
          </div>
          <a href="/#new">New</a>
          <a href="/#story">Journal</a>
        </nav>

        <div className="headerActions">
          <button
            className="headerIcon"
            aria-label="Search"
            onClick={() => setSearchOpen(true)}
          >
            <Search size={19} />
          </button>
          <Link className="headerIcon desktopAction" href="/#wishlist" aria-label="Wishlist">
            <Heart size={19} />
          </Link>
          <div className="accountMenu">
            <button
              className="headerIcon desktopAction"
              aria-label="Account menu"
              onClick={() => setAccountOpen((open) => !open)}
            >
              <UserRound size={19} />
            </button>
            {accountOpen && (
              <div className="accountPopover">
                <span>Your Aure</span>
                <Link href="/account">Profile</Link>
                <Link href="/auth/login">Sign in</Link>
              </div>
            )}
          </div>
          <Link className="headerIcon" href="/cart" aria-label="Shopping bag">
            <ShoppingBag size={19} />
          </Link>
        </div>
      </header>

      {searchOpen && (
        <div className="overlay" role="presentation" onMouseDown={() => setSearchOpen(false)}>
          <section
            className="searchPanel"
            role="dialog"
            aria-modal="true"
            aria-label="Search products"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="searchInput">
              <Search size={20} />
              <input
                autoFocus
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search the collection"
              />
              <button aria-label="Close search" onClick={() => setSearchOpen(false)}>
                <X size={20} />
              </button>
            </div>
            <div className="searchSuggestions">
              <span>{query ? "Results" : "Popular now"}</span>
              {suggestions.map((product) => (
                <Link key={product.id} href={`/product/${product.slug}`}>
                  <div>
                    <strong>{product.name}</strong>
                    <small>{product.category}</small>
                  </div>
                  <span>{formatPrice(product.price)}</span>
                </Link>
              ))}
              {suggestions.length === 0 && <p>No pieces found.</p>}
            </div>
          </section>
        </div>
      )}

      {menuOpen && (
        <div className="mobileMenu" role="dialog" aria-modal="true">
          <div className="mobileMenuTop">
            <span className="siteLogo">AURE</span>
            <button aria-label="Close menu" onClick={() => setMenuOpen(false)}>
              <X size={22} />
            </button>
          </div>
          <nav>
            <a href="/#shop" onClick={() => setMenuOpen(false)}>Shop</a>
            <a href="/#new" onClick={() => setMenuOpen(false)}>New arrivals</a>
            <a href="/#bestsellers" onClick={() => setMenuOpen(false)}>Best sellers</a>
            <a href="/#story" onClick={() => setMenuOpen(false)}>Our story</a>
            <Link href="/account">Account</Link>
            <Link href="/cart">Shopping bag</Link>
          </nav>
        </div>
      )}
    </>
  );
}
