import { useEffect, useState } from "react";
import Nav from "../components/Nav.jsx";
import Footer from "../components/Footer.jsx";
import Icon from "../components/Icon.jsx";
import EmptyState from "../components/EmptyState.jsx";
import { SkeletonCard } from "../components/Skeleton.jsx";
import { listProducts, listBrands } from "../services/api.js";

const skinTypes = ["dry", "oily", "combination", "sensitive", "normal"];
const concerns = ["hydration", "barrier", "acne", "texture", "redness", "dullness"];

export default function Shop() {
  const [products, setProducts] = useState(null);
  const [brands, setBrands] = useState([]);
  const [skinType, setSkinType] = useState("");
  const [concern, setConcern] = useState("");
  const [error, setError] = useState("");
  const [active, setActive] = useState(null);

  useEffect(() => {
    listBrands().then(setBrands).catch(() => {});
  }, []);

  useEffect(() => {
    setProducts(null);
    setError("");
    listProducts({ skinType, concern })
      .then(setProducts)
      .catch((e) => setError(e.message));
  }, [skinType, concern]);

  const spotlight = brands[0];

  return (
    <>
      <Nav />
      <div className="mx-auto max-w-[1200px] px-5 py-10">
        <header className="max-w-2xl">
          <h1 className="display text-4xl">Shop the edit</h1>
          <p className="mt-2 text-[color:var(--text-2)]">
            A curated shelf of independent clean-beauty brands — each with the founder's
            story attached. Filter to your skin, or take the quiz for a personalized match.
          </p>
        </header>

        {}
        <div className="mt-10 flex flex-col gap-4 border-b border-[color:var(--hairline)] pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-3">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[color:var(--text-2)]">Skin type</p>
              <div className="flex flex-wrap gap-2">
                {skinTypes.map((s) => (
                  <FilterChip key={s} label={s} active={skinType === s} onClick={() => setSkinType(skinType === s ? "" : s)} />
                ))}
              </div>
            </div>
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[color:var(--text-2)]">Concern</p>
              <div className="flex flex-wrap gap-2">
                {concerns.map((c) => (
                  <FilterChip key={c} label={c} active={concern === c} onClick={() => setConcern(concern === c ? "" : c)} />
                ))}
              </div>
            </div>
          </div>
          {(skinType || concern) && (
            <button
              className="text-sm text-[color:var(--text-2)] hover:text-[color:var(--text-1)]"
              onClick={() => {
                setSkinType("");
                setConcern("");
              }}
            >
              Clear filters
            </button>
          )}
        </div>

        {/* Grid */}
        <div className="mt-8">
          {error && (
            <div className="card" role="alert">
              <p className="text-sm" style={{ color: "var(--accent-600)" }}>{error}</p>
            </div>
          )}

          {!products && !error && (
            <div className="grid gap-6 [grid-template-columns:repeat(auto-fill,minmax(min(100%,16rem),1fr))]">
              {Array.from({ length: 6 }).map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          )}

          {products && products.length === 0 && (
            <EmptyState
              icon="ph:funnel"
              title="No matches for that combination"
              body="Try loosening a filter, or take the skin quiz to let us build the edit for you."
            />
          )}

          {products && products.length > 0 && (
            <div className="grid gap-6 [grid-template-columns:repeat(auto-fill,minmax(min(100%,16rem),1fr))]">
              {products.map((p) => (
                <ProductCard key={p.id} product={p} onOpen={() => setActive(p)} />
              ))}
            </div>
          )}
        </div>
      </div>

      {active && <ProductDetail product={active} onClose={() => setActive(null)} />}
      <Footer />
    </>
  );
}

function FilterChip({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className="pill capitalize transition-colors"
      style={
        active
          ? { background: "var(--brand)", color: "#fff", borderColor: "var(--brand)" }
          : undefined
      }
    >
      {label}
    </button>
  );
}

function ProductCard({ product, onOpen }) {
  return (
    <article className="card group !p-0 overflow-hidden">
      <div className="relative aspect-[4/3] overflow-hidden bg-[color:var(--surface-2)]">
        <img
          data--img
          data-desc={`Clean-beauty product photo for ${product.name}`}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[var(--dur-slow)] ease-[var(--ease-hover)] group-hover:scale-105"
          src={`https://picsum.photos/seed/${encodeURIComponent(product.imageSeed)}/600/450`}
        />
        <span
          className="absolute left-3 top-3 pill"
          style={{ background: "var(--surface)", color: "var(--brand)" }}
        >
          {product.brand?.name}
        </span>
      </div>
      <div className="p-5">
        <h3 className="display text-lg">{product.name}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-[color:var(--text-2)]">{product.description}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {product.skinTypes.slice(0, 2).map((s) => (
            <span key={s} className="pill capitalize text-[11px]">{s}</span>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between">
          <span className="font-semibold tabular-nums">${product.price.toFixed(0)}</span>
          <button className="btn-secondary !px-3 !py-1.5 text-sm" onClick={onOpen}>
            View story
          </button>
        </div>
      </div>
    </article>
  );
}

function ProductDetail({ product, onClose }) {
  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="card max-h-[90dvh] w-full max-w-2xl overflow-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between">
          <span className="pill">{product.brand?.name}</span>
          <button className="btn-secondary !px-2.5 !py-1.5" onClick={onClose} aria-label="Close">
            <Icon name="ph:x" width={16} />
          </button>
        </div>
        <div className="mt-4 aspect-[16/9] overflow-hidden rounded-[var(--radius)] bg-[color:var(--surface-2)]">
          <img
            data--img
            data-desc={`Clean-beauty product photo for ${product.name}`}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover"
            src={`https://picsum.photos/seed/${encodeURIComponent(product.imageSeed)}/900/506`}
          />
        </div>
        <h2 className="display mt-5 text-2xl">{product.name}</h2>
        <p className="mt-2 leading-relaxed text-[color:var(--text-2)]">{product.description}</p>
        {product.brand?.story && (
          <div className="hairline-t mt-5 pt-5">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-[color:var(--text-2)]">
              The brand story
            </h3>
            <p className="mt-2 leading-relaxed">{product.brand.story}</p>
            {product.brand.founderName && (
              <p className="mt-2 text-sm text-[color:var(--text-2)]">— {product.brand.founderName}</p>
            )}
          </div>
        )}
        <div className="mt-6 flex items-center justify-between">
          <span className="display text-2xl tabular-nums">${product.price.toFixed(0)}</span>
          <button className="btn-cta">Add to bag</button>
        </div>
      </div>
    </div>
  );
}