"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Check, LoaderCircle, Plus } from "lucide-react";
import { motion } from "framer-motion";
import { addToCart } from "@/app/cart/actions";

export function AddToCartButton({
  productId,
  productName,
  onAdded,
  label,
  className,
}: {
  productId: string;
  productName: string;
  onAdded?: () => void;
  label?: string;
  className?: string;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [added, setAdded] = useState(false);

  function handleAdd() {
    startTransition(async () => {
      const result = await addToCart(productId);

      if (result.requiresAuth) {
        router.push("/auth/login?message=Sign in to add items to your bag.");
        return;
      }

      if (result.ok) {
        setAdded(true);
        onAdded?.();
        window.setTimeout(() => setAdded(false), 1400);
      }
    });
  }

  return (
    <motion.button
      aria-label={`Add ${productName} to cart`}
      className={className}
      disabled={pending}
      onClick={handleAdd}
      type="button"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.92 }}
      animate={added ? { scale: [1, 1.08, 1] } : { scale: 1 }}
      transition={{ duration: 0.24 }}
    >
      {pending ? <LoaderCircle className="spin" size={18} /> : added ? <Check size={18} /> : <Plus size={18} />}
      {label && <span>{added ? "Added to bag" : pending ? "Adding" : label}</span>}
    </motion.button>
  );
}
