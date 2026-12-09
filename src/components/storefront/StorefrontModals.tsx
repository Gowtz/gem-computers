"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  MessageCircle,
  Phone,
  Plus,
  Send,
  Trash2,
  X,
} from "lucide-react";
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#20252A]/50 p-4 backdrop-blur-xs"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl overflow-hidden rounded-[24px] bg-white shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F5F3] text-[#20252A] transition-colors hover:bg-[#EAEAE6]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="grid sm:grid-cols-2">
              <div className="relative aspect-square bg-[#F5F5F3] p-6">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 640px) 100vw, 320px"
                  className="object-contain p-6"
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-7">
                <div>
                  <span className="inline-block rounded-full bg-[#F5F5F3] px-3 py-1 text-[11px] font-medium text-[#68747C]">
                    {product.categoryLabel} · {product.availability}
                  </span>
                  <h3 className="mt-3 text-xl font-semibold tracking-tight text-[#20252A]">
                    {product.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#68747C]">
                    {product.shortSpec}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-[#20252A]/8 pt-4 text-xs text-[#20252A]/85">
                    {product.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4779DB]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-[#20252A]/8 pt-4">
                  <div className="flex items-baseline justify-between">
                    <span className="text-base font-semibold text-[#20252A]">
                      {product.pricePlaceholder}
                    </span>
                    {product.originalPricePlaceholder && (
                      <span className="text-xs text-[#68747C] line-through">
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
                          ? "bg-[#83BFC1]/25 text-[#20252A]"
                          : "bg-[#20252A] text-white hover:bg-[#4779DB]"
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="h-4 w-4 text-[#4779DB]" />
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
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#20252A]/15 px-4 py-3 text-xs font-medium text-[#20252A] transition-colors hover:border-[#4779DB] hover:text-[#4779DB]"
                    >
                      <MessageCircle className="h-4 w-4" />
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
  onProceedToQuote: (subject: string) => void;
}

export function EnquiryDrawer({
  open,
  items,
  onClose,
  onRemoveItem,
  onProceedToQuote,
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
          className="fixed inset-0 z-50 flex justify-end bg-[#20252A]/45 backdrop-blur-xs"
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
            <div className="flex items-center justify-between border-b border-[#20252A]/8 px-6 py-5">
              <div>
                <h3 className="text-lg font-semibold text-[#20252A]">
                  Enquiry List ({items.length})
                </h3>
                <p className="text-xs text-[#68747C]">
                  Select hardware or services to request pricing & availability
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close enquiry drawer"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F5F3] text-[#20252A] hover:bg-[#EAEAE6]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <p className="text-sm font-medium text-[#20252A]">
                    Your enquiry list is empty
                  </p>
                  <p className="mt-1.5 max-w-xs text-xs text-[#68747C]">
                    Add products from the catalog or request a custom quote
                    directly.
                  </p>
                </div>
              ) : (
                <ul className="space-y-3">
                  {items.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center gap-3.5 rounded-2xl border border-[#20252A]/8 bg-[#F5F5F3] p-3"
                    >
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-white">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="64px"
                          className="object-contain p-2"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-[#20252A]">
                          {item.name}
                        </p>
                        <p className="text-xs text-[#68747C]">
                          {item.categoryLabel}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="flex h-8 w-8 items-center justify-center rounded-full text-[#68747C] transition-colors hover:bg-white hover:text-[#20252A]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="border-t border-[#20252A]/8 bg-[#F7F7F5] p-6">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onProceedToQuote(summarySubject);
                }}
                className="w-full rounded-full bg-[#20252A] py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#4779DB]"
              >
                Request Quote for {items.length > 0 ? `${items.length} Item(s)` : "Project"}
              </button>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* -------------------------------------------------------------------------- */
/* Quote / Contact Modal                                                      */
/* -------------------------------------------------------------------------- */

interface QuoteModalProps {
  open: boolean;
  initialSubject: string;
  onClose: () => void;
}

export function QuoteModal({ open, initialSubject, onClose }: QuoteModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <QuoteModalContent
          key={`${open}-${initialSubject}`}
          initialSubject={initialSubject}
          onClose={onClose}
        />
      )}
    </AnimatePresence>
  );
}

function QuoteModalContent({
  initialSubject,
  onClose,
}: {
  initialSubject: string;
  onClose: () => void;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState(initialSubject);
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappText = encodeURIComponent(
    `Hello Gem Computers,\nName: ${name || "Customer"}\nPhone: ${
      phone || "Not provided"
    }\nTopic: ${subject}\nDetails: ${notes || "Requesting assistance"}`
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#20252A]/50 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.22 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg rounded-[24px] bg-white p-6 shadow-2xl sm:p-8"
      >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close contact modal"
              className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F5F3] text-[#20252A] hover:bg-[#EAEAE6]"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#4779DB]">
              {BUSINESS_INFO.name}
            </p>
            <h3 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#20252A]">
              Request a Quote or Support
            </h3>
            <p className="mt-1 text-xs text-[#68747C]">
              Share what you need and our team will respond with availability and
              recommendations.
            </p>

            {submitted ? (
              <div className="mt-6 rounded-2xl bg-[#F5F5F3] p-6 text-center">
                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#83BFC1]/25 text-[#20252A]">
                  <Check className="h-5 w-5 text-[#4779DB]" />
                </div>
                <h4 className="mt-3 text-base font-semibold text-[#20252A]">
                  Enquiry Prepared
                </h4>
                <p className="mt-1 text-xs text-[#68747C]">
                  Send it directly via WhatsApp for the fastest response, or call
                  us at {BUSINESS_INFO.phoneDisplay}.
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-2.5">
                  <a
                    href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${whatsappText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#20252A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#4779DB]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Send on WhatsApp</span>
                  </a>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="inline-flex items-center gap-2 rounded-full border border-[#20252A]/15 bg-white px-5 py-2.5 text-xs font-medium text-[#20252A]"
                  >
                    <Phone className="h-4 w-4" />
                    <span>Call Store</span>
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
                <div>
                  <label className="block text-xs font-medium text-[#20252A]">
                    Topic / Service
                  </label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    required
                    className="mt-1 w-full rounded-xl border border-[#20252A]/12 bg-[#F7F7F5] px-3.5 py-2.5 text-sm text-[#20252A] focus:border-[#4779DB] focus:bg-white focus:outline-none"
                  />
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-medium text-[#20252A]">
                      Your Name
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      required
                      className="mt-1 w-full rounded-xl border border-[#20252A]/12 bg-[#F7F7F5] px-3.5 py-2.5 text-sm text-[#20252A] focus:border-[#4779DB] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#20252A]">
                      Phone / WhatsApp
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 ..."
                      required
                      className="mt-1 w-full rounded-xl border border-[#20252A]/12 bg-[#F7F7F5] px-3.5 py-2.5 text-sm text-[#20252A] focus:border-[#4779DB] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#20252A]">
                    Requirements
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Tell us about the laptop, custom PC specs, repair issue, CCTV cameras, or Wi-Fi coverage..."
                    className="mt-1 w-full rounded-xl border border-[#20252A]/12 bg-[#F7F7F5] px-3.5 py-2.5 text-sm text-[#20252A] focus:border-[#4779DB] focus:bg-white focus:outline-none"
                  />
                </div>
                <div className="flex items-center justify-between gap-3 pt-2">
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#68747C] hover:text-[#20252A]"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>{BUSINESS_INFO.phoneDisplay}</span>
                  </a>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-[#20252A] px-6 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#4779DB]"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>Continue</span>
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
  );
}
