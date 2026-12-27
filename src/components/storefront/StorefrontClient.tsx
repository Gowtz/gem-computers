"use client";

import React, { useState } from "react";
import { MessageCircle } from "lucide-react";
import { BUSINESS_INFO, ProductFilter, ProductItem } from "@/data/storefront";
import { Header } from "@/components/storefront/Header";
import { HeroSection } from "@/components/storefront/HeroSection";
import { CategoriesSection } from "@/components/storefront/CategoriesSection";
import { ProductsSection } from "@/components/storefront/ProductsSection";
import { RepairPromoSection } from "@/components/storefront/RepairPromoSection";
import { CustomBuildSection } from "@/components/storefront/CustomBuildSection";
import { SecurityNetworkingSection } from "@/components/storefront/SecurityNetworkingSection";
import { WhyChooseUsSection } from "@/components/storefront/WhyChooseUsSection";
import { ContactBannerSection } from "@/components/storefront/ContactBannerSection";
import { StoreMapSection } from "@/components/storefront/StoreMapSection";
import { Footer } from "@/components/storefront/Footer";
import {
  EnquiryDrawer,
  ProductDetailModal,
} from "@/components/storefront/StorefrontModals";

interface StorefrontClientProps {
  initialProducts: ProductItem[];
  initialCategories: string[];
}

export function StorefrontClient({
  initialProducts,
  initialCategories,
}: StorefrontClientProps) {
  const [activeFilter, setActiveFilter] = useState<ProductFilter>("All");
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(
    null
  );
  const [enquiryItems, setEnquiryItems] = useState<ProductItem[]>([]);
  const [enquiryDrawerOpen, setEnquiryDrawerOpen] = useState(false);

  const handleOpenQuoteModal = (subject = "General Enquiry") => {
    const url = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
      `Hello Gem Computers, I would like to enquire about: ${subject}`
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleToggleEnquiryProduct = (product: ProductItem) => {
    setEnquiryItems((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      if (exists) {
        return prev.filter((item) => item.id !== product.id);
      }
      return [...prev, product];
    });
  };

  const handleRemoveEnquiryItem = (id: string) => {
    setEnquiryItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen w-full bg-white text-[#0A0A0C]">
      <Header
        enquiryCount={enquiryItems.length}
        onOpenEnquiryDrawer={() => setEnquiryDrawerOpen(true)}
        onOpenQuoteModal={handleOpenQuoteModal}
        onSelectProductFilter={setActiveFilter}
      />

      <main>
        <HeroSection onOpenQuoteModal={handleOpenQuoteModal} />

        <CategoriesSection onSelectCategoryFilter={setActiveFilter} />

        <ProductsSection
          products={initialProducts}
          categories={initialCategories}
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          onViewDetails={setSelectedProduct}
          onEnquireProduct={handleToggleEnquiryProduct}
          enquiryIds={enquiryItems.map((i) => i.id)}
        />

        <RepairPromoSection onOpenQuoteModal={handleOpenQuoteModal} />

        <CustomBuildSection onOpenQuoteModal={handleOpenQuoteModal} />

        <SecurityNetworkingSection onOpenQuoteModal={handleOpenQuoteModal} />

        <WhyChooseUsSection />

        <ContactBannerSection onOpenQuoteModal={handleOpenQuoteModal} />

        <StoreMapSection />
      </main>

      <Footer
        onSelectProductFilter={setActiveFilter}
        onOpenQuoteModal={handleOpenQuoteModal}
      />

      {/* Mobile Sticky WhatsApp Pill */}
      <a
        href={BUSINESS_INFO.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Gem Computers"
        className="fixed right-5 bottom-5 z-30 inline-flex items-center gap-2 rounded-full bg-[#0A0A0C] px-5 py-3 text-xs font-semibold text-white shadow-[0_8px_24px_rgba(0,0,0,0.18)] transition-transform active:scale-95 md:hidden"
      >
        <MessageCircle className="h-4 w-4 text-[#08A85B]" />
        <span>WhatsApp</span>
      </a>

      {/* Interactive Modals & Drawers */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddEnquiry={handleToggleEnquiryProduct}
        isAdded={
          selectedProduct
            ? enquiryItems.some((i) => i.id === selectedProduct.id)
            : false
        }
      />

      <EnquiryDrawer
        open={enquiryDrawerOpen}
        items={enquiryItems}
        onClose={() => setEnquiryDrawerOpen(false)}
        onRemoveItem={handleRemoveEnquiryItem}
      />
    </div>
  );
}
