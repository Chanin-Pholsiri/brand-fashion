import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getProductBySlug, products } from "@/lib/products";
import AddToCartButton from "@/components/AddToCartButton";

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Not Found" };
  return {
    title: product.name,
    description: product.description,
    keywords: [product.name, product.type, product.collection, "Brand Fashion", "แฟชั่น", "เสื้อผ้าผู้หญิง"],
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: `${product.name} | Brand Fashion`,
      description: product.description,
      url: `/products/${product.slug}`,
      type: "website",
    },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = products.filter((p) => p.type === product.type && p.id !== product.id).slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    brand: { "@type": "Brand", name: "Brand Fashion" },
    category: product.type,
    offers: {
      "@type": "Offer",
      priceCurrency: "THB",
      price: product.price,
      availability: "https://schema.org/InStock",
      url: `https://www.brandfashion.th/products/${product.slug}`,
    },
    size: product.sizes,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Breadcrumb */}
      <div className="max-w-screen-xl mx-auto px-6 md:px-10 py-5">
        <div className="flex items-center gap-2 text-[10px] text-muted tracking-[0.2em] uppercase">
          <Link href="/" className="hover:text-ink transition-colors">Home</Link>
          <span>/</span>
          <Link href="/collections" className="hover:text-ink transition-colors">Collections</Link>
          <span>/</span>
          <Link href={`/collections?category=${product.type}`} className="hover:text-ink transition-colors">{product.type}</Link>
          <span>/</span>
          <span className="text-ink">{product.name}</span>
        </div>
      </div>

      {/* Product Layout */}
      <section className="max-w-screen-xl mx-auto px-6 md:px-10 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Images */}
          <div className="grid grid-cols-2 gap-2">
            <div className="col-span-2 aspect-[3/4] flex items-center justify-center" style={{ background: product.bg }}>
              {product.tag && (
                <div className="absolute top-4 left-4">
                  <span className="text-[9px] tracking-[0.2em] uppercase bg-white text-ink px-2.5 py-1 font-medium">{product.tag}</span>
                </div>
              )}
              <span className="text-border font-display text-sm tracking-widest uppercase">Main Image</span>
            </div>
            <div className="aspect-square flex items-center justify-center" style={{ background: product.bg, opacity: 0.8 }}>
              <span className="text-border text-[10px] tracking-widest uppercase">Detail</span>
            </div>
            <div className="aspect-square flex items-center justify-center" style={{ background: product.bg, opacity: 0.6 }}>
              <span className="text-border text-[10px] tracking-widest uppercase">Detail</span>
            </div>
          </div>

          {/* Product Info */}
          <div className="lg:pt-4 lg:sticky lg:top-24 lg:self-start">
            <p className="text-[10px] text-muted tracking-[0.25em] uppercase mb-3">{product.type} — {product.collection}</p>
            <h1 className="font-display font-light text-4xl md:text-5xl text-ink mb-3">{product.name}</h1>
            <p className="text-xl text-ink mb-6">฿{product.price.toLocaleString()}</p>
            <p className="text-sm text-ink-light leading-relaxed mb-8">{product.description}</p>

            {/* Add to Cart */}
            <AddToCartButton product={product} />

            {/* Shopee alternative */}
            <a href="https://shopee.co.th" target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full border border-[#EE4D2D] text-[#EE4D2D] text-[11px] tracking-[0.22em] uppercase py-3.5 mt-3 hover:bg-[#EE4D2D] hover:text-white transition-colors">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
              Buy on Shopee
            </a>

            {/* Links */}
            <div className="flex items-center gap-5 mt-5">
              <Link href="/size-guide" className="text-[11px] tracking-widest uppercase text-muted hover:text-ink underline underline-offset-2 transition-colors">Size Guide</Link>
              <span className="text-border">·</span>
              <Link href="/shipping" className="text-[11px] tracking-widests uppercase text-muted hover:text-ink underline underline-offset-2 transition-colors">Shipping & Returns</Link>
            </div>

            {/* Details accordion */}
            <div className="mt-10 border-t border-border pt-8 space-y-5">
              <div>
                <p className="text-[10px] tracking-[0.28em] uppercase text-ink font-medium mb-4">Product Details</p>
                <ul className="space-y-2">
                  {product.details.map((d) => (
                    <li key={d} className="flex items-start gap-2 text-[13px] text-ink-light">
                      <span className="text-border mt-0.5 shrink-0">—</span>
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="border-t border-border">
          <div className="max-w-screen-xl mx-auto px-6 md:px-10 py-16">
            <h2 className="font-display font-light text-3xl text-ink mb-10">You May Also Like</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {related.map((item) => (
                <Link key={item.id} href={`/products/${item.slug}`} className="group block">
                  <div className="aspect-[3/4] img-zoom mb-3" style={{ background: item.bg }} />
                  <p className="text-[10px] text-muted tracking-widests uppercase mb-1">{item.type}</p>
                  <p className="text-[13px] text-ink group-hover:underline underline-offset-2">{item.name}</p>
                  <p className="text-[13px] text-ink-light mt-0.5">฿{item.price.toLocaleString()}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
