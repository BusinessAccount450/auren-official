import { useState, useEffect } from 'react';
import { ExternalLink, Eye, X } from 'lucide-react';
import {
  SITE_CONFIG,
  WEAR_SECTION,
  type WearProduct,
} from '../data/aurenData';
import { WearTechnicalPlate } from './ArtworkVisual';
import { ImageWithFallback } from './ImageWithFallback';

export function WearSection() {
  const [activeProduct, setActiveProduct] = useState<WearProduct | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>('M');

  useEffect(() => {
    if (!activeProduct) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveProduct(null);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeProduct]);

  const openProductModal = (product: WearProduct) => {
    setSelectedSize(product.sizes.includes('M') ? 'M' : product.sizes[0]);
    setActiveProduct(product);
  };

  return (
    <section
      id="wear"
      className="border-b border-white/10 bg-[#050505] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* Header */}
        <div className="grid gap-8 border-b border-white/10 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-zinc-400">
              {WEAR_SECTION.eyebrow}
            </p>
            <h2
              className="mt-4 font-display font-normal text-[#F5F5F5] leading-[1.08]"
              style={{
                fontSize: 'clamp(2rem, 3.6vw, 3.25rem)',
                textWrap: 'balance',
              }}
            >
              {WEAR_SECTION.title}
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col items-start gap-6">
            <p className="text-[15px] leading-[1.7] text-zinc-300">
              {WEAR_SECTION.intro}
            </p>
            <a
              href={SITE_CONFIG.printifyStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 bg-[#F5F5F5] px-6 py-2.5 text-xs font-medium tracking-[0.12em] uppercase text-[#050505] transition-colors duration-200 hover:bg-white whitespace-nowrap shrink-0"
            >
              <span>Shop Printify Storefront</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Product Grid */}
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-2">
          {WEAR_SECTION.products.map((product) => {
            const storeUrl = product.printifyUrl || SITE_CONFIG.printifyStoreUrl;
            return (
              <article
                key={product.id}
                className="group flex flex-col border border-white/10 bg-[#09090B] transition-transform duration-200 hover:-translate-y-0.5 hover:border-white/25"
              >
                {/* Product Media */}
                <button
                  type="button"
                  onClick={() => openProductModal(product)}
                  aria-label={`Inspect ${product.name}`}
                  className="relative aspect-[4/3] w-full overflow-hidden border-b border-white/10 bg-[#0C0C0E] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {product.imageUrl ? (
                    <ImageWithFallback
                      src={product.imageUrl}
                      alt={product.imageAlt}
                      fallbackLabel={product.name}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                  ) : (
                    <WearTechnicalPlate
                      silhouette={product.silhouette}
                      sku={product.sku}
                      title={product.name}
                    />
                  )}
                  <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 bg-[#050505]/85 px-3 py-1.5 text-[11px] font-medium tracking-[0.12em] uppercase text-zinc-200 opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                    <Eye className="h-3 w-3" />
                    Inspect Garment
                  </span>
                </button>

                {/* Product Details */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-2 text-xs text-zinc-400">
                        <span className="uppercase tracking-[0.12em]">
                          {product.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono text-zinc-500">
                          {product.sku}
                        </span>
                      </div>
                      <span className="font-mono text-[15px] font-medium text-[#F5F5F5] tabular-nums">
                        {product.price}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl sm:text-3xl text-[#F5F5F5]">
                      {product.name}
                    </h3>

                    <p className="mt-2.5 text-sm leading-[1.65] text-zinc-400">
                      {product.description}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                      <span>{product.fabricWeight}</span>
                      <span aria-hidden="true">·</span>
                      <span>{product.fit}</span>
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                    <a
                      href={storeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 bg-[#F5F5F5] px-5 py-2 text-xs font-medium tracking-[0.12em] uppercase text-[#050505] transition-colors duration-200 hover:bg-white whitespace-nowrap"
                    >
                      <span>Shop Now</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => openProductModal(product)}
                      className="inline-flex min-h-[42px] items-center justify-center border border-white/20 px-5 py-2 text-xs font-medium tracking-[0.12em] uppercase text-zinc-200 transition-colors duration-200 hover:border-white hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Specifications
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Contiguous Garment Specification & Purchase Modal */}
      {activeProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeProduct.name}
          onClick={() => setActiveProduct(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto border border-white/15 bg-[#08080A]"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <div className="flex items-center gap-2 text-xs text-zinc-400">
                <span className="uppercase tracking-[0.12em]">
                  {activeProduct.category}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono">{activeProduct.sku}</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveProduct(null)}
                aria-label="Close garment details"
                className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center border border-white/15 text-zinc-300 hover:border-white hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid md:grid-cols-12">
              <div className="md:col-span-6 border-b border-white/10 bg-[#0C0C0E] md:border-b-0 md:border-r">
                <div className="aspect-[4/3] h-full w-full">
                  {activeProduct.imageUrl ? (
                    <ImageWithFallback
                      src={activeProduct.imageUrl}
                      alt={activeProduct.imageAlt}
                      fallbackLabel={activeProduct.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <WearTechnicalPlate
                      silhouette={activeProduct.silhouette}
                      sku={activeProduct.sku}
                      title={activeProduct.name}
                    />
                  )}
                </div>
              </div>

              <div className="md:col-span-6 flex flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-3xl text-[#F5F5F5]">
                      {activeProduct.name}
                    </h3>
                    <span className="font-mono text-lg font-medium text-[#F5F5F5] tabular-nums">
                      {activeProduct.price}
                    </span>
                  </div>

                  <div className="mt-2 flex items-center gap-2 text-xs text-zinc-400">
                    <span>{activeProduct.fabricWeight}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeProduct.fit}</span>
                  </div>

                  <p className="mt-5 text-sm leading-[1.7] text-zinc-300">
                    {activeProduct.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-white/10 pt-5 text-xs text-zinc-300">
                    {activeProduct.details.map((detail) => (
                      <li key={detail} className="flex items-center gap-2.5">
                        <span
                          aria-hidden="true"
                          className="h-px w-3 bg-zinc-500"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Size Selection Reference */}
                  <div className="mt-6">
                    <span className="block font-mono text-[11px] tracking-[0.16em] uppercase text-zinc-400">
                      Available Sizes
                    </span>
                    <div className="mt-2.5 flex items-center gap-2">
                      {activeProduct.sizes.map((size) => {
                        const isSelected = selectedSize === size;
                        return (
                          <button
                            key={size}
                            type="button"
                            onClick={() => setSelectedSize(size)}
                            className={`min-h-[40px] min-w-[44px] border px-3 text-xs font-mono transition-colors cursor-pointer ${
                              isSelected
                                ? 'border-white bg-[#F5F5F5] text-[#050505]'
                                : 'border-white/15 text-zinc-300 hover:border-white/40'
                            }`}
                          >
                            {size}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="mt-8 border-t border-white/10 pt-6">
                  <a
                    href={
                      activeProduct.printifyUrl || SITE_CONFIG.printifyStoreUrl
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 bg-[#F5F5F5] px-6 py-3 text-xs font-medium tracking-[0.12em] uppercase text-[#050505] transition-colors hover:bg-white"
                  >
                    <span>Shop Now ({selectedSize}) on Printify</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <p className="mt-3 text-center text-[11px] text-zinc-500">
                    Fulfilled externally via AUREN official Printify storefront.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
