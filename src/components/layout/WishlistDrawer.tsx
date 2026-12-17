"use client";

import React, { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Trash2, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useSmoothScroll } from "@/context/SmoothScrollContext";
import { SHOWROOM_GARMENTS } from "@/lib/showroom-data";
import { formatINR } from "@/lib/currency";
import { backdropVariants, drawerVariants } from "@/lib/motion";

export function WishlistDrawer() {
  const {
    wishlist,
    isWishlistOpen,
    closeWishlist,
    removeFromWishlist,
    addItem,
    setFocusedGarment,
  } = useCart();
  const { scrollToSection } = useSmoothScroll();
  const shouldReduceMotion = useReducedMotion();
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isWishlistOpen) return;
    closeBtnRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeWishlist();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closeWishlist, isWishlistOpen]);

  return (
    <AnimatePresence>
      {isWishlistOpen && (
        <>
          <motion.div
            key="wishlist-backdrop"
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={closeWishlist}
            className="fixed inset-0 z-[200] bg-obsidian/45 backdrop-blur-[2px]"
            aria-hidden="true"
          />
          <motion.aside
            key="wishlist-drawer"
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-label="Saved Wishlist"
            variants={
              shouldReduceMotion
                ? { hidden: { opacity: 0 }, visible: { opacity: 1 }, exit: { opacity: 0 } }
                : drawerVariants
            }
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-y-0 right-0 z-[210] flex w-full max-w-md flex-col border-l border-stone bg-porcelain text-obsidian"
          >
            <div className="flex items-center justify-between border-b border-stone px-6 py-5">
              <h2 className="font-serif text-2xl font-light tracking-wide">
                Wishlist ({wishlist.length})
              </h2>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeWishlist}
                aria-label="Close wishlist (Esc)"
                className="p-1.5 text-obsidian transition-opacity duration-[var(--dur-instant)] hover:opacity-65"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6" data-lenis-prevent>
              {wishlist.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <p className="font-serif text-xl text-obsidian/80">
                    No garments saved yet.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      closeWishlist();
                      scrollToSection("popular-picks");
                    }}
                    className="mt-6 border border-obsidian px-6 py-3 font-sans text-xs uppercase tracking-[0.2em] text-obsidian transition-colors duration-[var(--dur-instant)] hover:bg-obsidian hover:text-porcelain"
                  >
                    Explore Showroom
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-stone">
                  {wishlist.map((item) => (
                    <li key={item.id} className="flex items-start justify-between gap-4 py-5">
                      <div className="flex items-start gap-4">
                        {item.image && (
                          <img
                            src={item.image}
                            alt={item.title}
                            className="h-20 w-16 shrink-0 bg-[#EFECE6] object-contain p-1"
                          />
                        )}
                        <div>
                          <button
                            type="button"
                            onClick={() => {
                              const found = SHOWROOM_GARMENTS.find((g) => g.id === item.id);
                              if (found) setFocusedGarment(found);
                              closeWishlist();
                              scrollToSection("focused-garment");
                            }}
                            className="text-left font-serif text-lg text-obsidian hover:text-oxblood"
                          >
                            {item.title}
                          </button>
                          <p className="mt-1 font-sans text-xs text-obsidian/70">
                            {formatINR(item.price)}
                          </p>
                          <button
                            type="button"
                            onClick={() =>
                              addItem({
                                id: item.id,
                                title: item.title,
                                slug: item.slug,
                                price: item.price,
                                size: "M",
                                image: item.image,
                              })
                            }
                            className="mt-3 border border-obsidian px-3.5 py-1.5 font-sans text-[10px] uppercase tracking-[0.18em] text-obsidian hover:bg-obsidian hover:text-porcelain"
                          >
                            Add to Bag
                          </button>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromWishlist(item.id)}
                        aria-label={`Remove ${item.title} from wishlist`}
                        className="p-1 text-obsidian/50 hover:text-oxblood"
                      >
                        <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
