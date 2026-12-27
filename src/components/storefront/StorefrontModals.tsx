"use client";

import React from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Check, MessageCircle, Package, Plus, Trash2, X } from "lucide-react";
import { BUSINESS_INFO, ProductItem } from "@/data/storefront";

/* -------------------------------------------------------------------------- */
/* Product Quick-View Modal                                                   */
/* -------------------------------------------------------------------------- */

interface ProductDetailModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onAddEnquiry: (product: ProductItem) => void;
  isAdded: boolean;
}

export function ProductDetailModal({
  product,
  onClose,
  onAddEnquiry,
  isAdded,
}: ProductDetailModalProps) {
  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[28px] bg-white shadow-[0_24px_64px_rgba(0,0,0,0.2)]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F5F7] text-[#0A0A0C] transition-colors hover:bg-[#ECECEF]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="grid sm:grid-cols-2">
              <div className="relative aspect-square bg-[#F5F5F7] p-6">
                {product.image ? (
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, 320px"
                    className="object-contain p-6"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-[#9A9AA0]">
                    <Package className="h-10 w-10 stroke-[1.5]" />
                    <span className="text-xs font-medium">No image</span>
                  </div>
                )}
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8">
                <div>
                  <span className="inline-block rounded-full bg-[#F5F5F7] px-3 py-1 text-[11px] font-medium text-[#6E6E73]">
                    {product.categoryLabel} · {product.availability}
                  </span>
                  <h3 className="mt-3 text-xl font-semibold tracking-tight text-[#0A0A0C]">
                    {product.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#6E6E73]">
                    {product.shortSpec}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-black/[0.06] pt-4 text-xs text-[#0A0A0C]">
                    {product.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0071E3]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-black/[0.06] pt-4">
                  <div className="flex items-baseline justify-between">
                    <span className="text-sm font-semibold text-[#0A0A0C]">
                      {product.pricePlaceholder}
                    </span>
                    {product.originalPricePlaceholder && (
                      <span className="text-xs text-[#9A9AA0] line-through">
                        {product.originalPricePlaceholder}
                      </span>
                    )}
                  </div>

                  <div className="mt-4 flex gap-2.5">
                    <button
                      type="button"
                      onClick={() => onAddEnquiry(product)}
                      className={`inline-flex flex-1 items-center justify-center gap-2 rounded-full py-3 text-xs font-semibold transition-colors ${
                        isAdded
                          ? "bg-[#08A85B]/15 text-[#08A85B]"
                          : "bg-[#0A0A0C] text-white hover:bg-[#222226]"
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="h-4 w-4" />
                          <span>Added to Enquiry</span>
                        </>
                      ) : (
                        <>
                          <Plus className="h-4 w-4" />
                          <span>Add to Enquiry</span>
                        </>
                      )}
                    </button>

                    <a
                      href={`${BUSINESS_INFO.whatsappHref}%20(${encodeURIComponent(
                        product.name
                      )})`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#F5F5F7] px-4 py-3 text-xs font-semibold text-[#0A0A0C] transition-colors hover:bg-[#ECECEF]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#08A85B]" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* -------------------------------------------------------------------------- */
/* Enquiry List Drawer                                                        */
/* -------------------------------------------------------------------------- */

interface EnquiryDrawerProps {
  open: boolean;
  items: ProductItem[];
  onClose: () => void;
  onRemoveItem: (id: string) => void;
}

export function EnquiryDrawer({
  open,
  items,
  onClose,
  onRemoveItem,
}: EnquiryDrawerProps) {
  const summarySubject =
    items.length > 0
      ? `Product Enquiry: ${items.map((i) => i.name).join(", ")}`
      : "General Hardware Enquiry";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex justify-end bg-black/35 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-black/[0.06] px-6 py-5">
              <div>
                <h3 className="text-lg font-semibold text-[#0A0A0C]">
                  Enquiry List ({items.length})
                </h3>
                <p className="text-xs text-[#6E6E73]">
                  Select hardware or services to request pricing & availability
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close enquiry drawer"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F5F7] text-[#0A0A0C] hover:bg-[#ECECEF]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <p className="text-sm font-semibold text-[#0A0A0C]">
                    Your enquiry list is empty
                  </p>
                  <p className="mt-1.5 max-w-xs text-xs text-[#6E6E73]">
                    Add products from the catalog or request a custom quote
                    directly.
                  </p>
                </div>
              ) : (
                <ul className="space-y-3">
                  {items.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center gap-3.5 rounded-2xl bg-[#F5F5F7] p-3"
                    >
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-white">
                        {item.image ? (
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            sizes="64px"
                            className="object-contain p-2"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-[#9A9AA0]">
                            <Package className="h-5 w-5 stroke-[1.5]" />
                          </div>
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-[#0A0A0C]">
                          {item.name}
                        </p>
                        <p className="text-xs text-[#6E6E73]">
                          {item.categoryLabel}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="flex h-8 w-8 items-center justify-center rounded-full text-[#6E6E73] transition-colors hover:bg-white hover:text-[#0A0A0C]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="border-t border-black/[0.06] bg-[#F5F5F7] p-6">
              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
                  `Hello Gem Computers, I would like to enquire about: ${summarySubject}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0A0A0C] py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#222226]"
              >
                <MessageCircle className="h-4 w-4 text-[#08A85B]" />
                <span>
                  Enquire via WhatsApp{" "}
                  {items.length > 0 ? `(${items.length} Item(s))` : ""}
                </span>
              </a>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
