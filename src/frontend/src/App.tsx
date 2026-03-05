// ============================================================
// DESI DRINK STALL — Configuration
// Edit the values below to customize your stall.
// ============================================================

// IMAGES: Replace files in /public/assets/generated/ to change drink photos.
// Match the filename exactly or update the image path in CONFIG.drinks above.

const CONFIG = {
  // Your WhatsApp number with country code (no + sign). E.g. "919876543210" = +91 98765 43210
  whatsappNumber: "919876543210",

  // Currency symbol shown next to prices
  currency: "₹",

  // Stall name and tagline shown in the header
  stallName: "Desi Drink Stall",
  tagline: "Fresh Desi Refreshments – Straight from the Kiosk!",

  // ─── Drink items ───────────────────────────────────────────
  // To change a price: update the `price` field.
  // To replace an image: drop a new file in /public/assets/generated/
  //   and update the `image` path here.
  drinks: [
    {
      id: 1,
      name: "Kala Khatta Zing",
      price: 40,
      description: "Tangy tamarind sharbat with chaat masala",
      image: "/assets/generated/kala-khatta-zing.dim_400x400.png",
      badge: "Popular",
    },
    {
      id: 2,
      name: "Tangy Orange Splash",
      price: 45,
      description: "Fresh orange juice with a fizzy twist",
      image: "/assets/generated/tangy-orange-splash.dim_400x400.png",
      badge: "Bestseller",
    },
    {
      id: 3,
      name: "Kacha Aam Cooler",
      price: 35,
      description: "Raw mango panna, cool and refreshing",
      image: "/assets/generated/kacha-aam-cooler.dim_400x400.png",
      badge: "Seasonal",
    },
    {
      id: 4,
      name: "Desi Masala Soda",
      price: 30,
      description: "Fizzy jeera soda with spice blend",
      image: "/assets/generated/desi-masala-soda.dim_400x400.png",
      badge: "",
    },
    {
      id: 5,
      name: "Nimbu Paani Cooler",
      price: 25,
      description: "Classic nimbu pani with black salt",
      image: "/assets/generated/nimbu-paani-cooler.dim_400x400.png",
      badge: "",
    },
    {
      id: 6,
      name: "Blue Lagoon Blast",
      price: 50,
      description: "Electric blue refresher with a citrus kick",
      image: "/assets/generated/blue-lagoon-blast.dim_400x400.png",
      badge: "Special",
    },
  ],
};

// ============================================================
// React Component Code — modify only if you know React
// ============================================================

import { AnimatePresence, motion } from "motion/react";
import { useCallback, useState } from "react";

// ── Badge color mapping per label ──────────────────────────
const BADGE_COLORS: Record<string, string> = {
  Popular: "bg-[oklch(0.85_0.12_55)] text-[oklch(0.3_0.1_50)]",
  Bestseller: "bg-[oklch(0.62_0.17_145)] text-white",
  Seasonal: "bg-[oklch(0.82_0.15_130)] text-[oklch(0.25_0.1_140)]",
  Special: "bg-[oklch(0.72_0.18_280)] text-white",
};

// ── Types ──────────────────────────────────────────────────
type DrinkItem = (typeof CONFIG.drinks)[number];

// ── DrinkCard Component ────────────────────────────────────
interface DrinkCardProps {
  drink: DrinkItem;
  quantity: number;
  index: number;
  onIncrement: (id: number) => void;
  onDecrement: (id: number) => void;
  currency: string;
}

function DrinkCard({
  drink,
  quantity,
  index,
  onIncrement,
  onDecrement,
  currency,
}: DrinkCardProps) {
  const cardIndex = index + 1;

  return (
    <motion.article
      data-ocid={`drink.card.${cardIndex}`}
      className="group relative flex flex-col bg-card rounded-3xl overflow-hidden drink-card-shadow transition-all duration-300 cursor-default"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: index * 0.07,
        duration: 0.4,
        ease: [0.34, 1.2, 0.64, 1],
      }}
      whileHover={{
        y: -6,
        boxShadow:
          "0 20px 25px -5px oklch(0.68 0.18 55 / 0.2), 0 8px 10px -6px oklch(0.68 0.18 55 / 0.12)",
      }}
    >
      {/* Drink image */}
      <div className="relative w-full aspect-square overflow-hidden bg-muted">
        <img
          src={drink.image}
          alt={drink.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Badge */}
        {drink.badge ? (
          <span
            className={`absolute top-3 left-3 text-xs font-bold px-2.5 py-1 rounded-full shadow-sm ${BADGE_COLORS[drink.badge] ?? "bg-primary text-primary-foreground"}`}
          >
            {drink.badge}
          </span>
        ) : null}

        {/* Quantity pill overlay when > 0 */}
        <AnimatePresence>
          {quantity > 0 && (
            <motion.div
              key="qty-badge"
              className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white shadow-lg"
              style={{ background: "oklch(0.62 0.17 145)" }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
            >
              {quantity}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Card body */}
      <div className="flex flex-col flex-1 p-4 gap-3">
        {/* Name + price row */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-base leading-tight text-foreground line-clamp-2">
              {drink.name}
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5 leading-snug line-clamp-2">
              {drink.description}
            </p>
          </div>
          <span
            className="text-base font-extrabold shrink-0 ml-2"
            style={{ color: "oklch(0.55 0.19 145)" }}
          >
            {currency}
            {drink.price}
          </span>
        </div>

        {/* Quantity controls */}
        <div className="flex items-center justify-between gap-2 mt-auto">
          <span className="text-xs text-muted-foreground font-medium">Qty</span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              data-ocid={`drink.decrement_button.${cardIndex}`}
              className="qty-btn"
              onClick={() => onDecrement(drink.id)}
              disabled={quantity === 0}
              aria-label={`Remove one ${drink.name}`}
            >
              <span className="leading-none select-none">−</span>
            </button>

            <motion.span
              key={quantity}
              className="w-8 text-center text-lg font-bold tabular-nums"
              initial={{ scale: 1.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 500, damping: 25 }}
              style={{ color: "oklch(0.3 0.05 50)" }}
            >
              {quantity}
            </motion.span>

            <button
              type="button"
              data-ocid={`drink.increment_button.${cardIndex}`}
              className="qty-btn"
              onClick={() => onIncrement(drink.id)}
              aria-label={`Add one ${drink.name}`}
            >
              <span className="leading-none select-none">+</span>
            </button>
          </div>
        </div>

        {/* Subtotal pill when qty > 0 */}
        <AnimatePresence>
          {quantity > 0 && (
            <motion.div
              className="rounded-xl py-1.5 px-3 flex items-center justify-between text-sm font-semibold"
              style={{
                background: "oklch(0.88 0.1 70)",
                color: "oklch(0.35 0.1 55)",
              }}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
            >
              <span>Subtotal</span>
              <span>
                {currency}
                {drink.price * quantity}
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
}

// ── WhatsApp SVG icon ───────────────────────────────────────
function WhatsAppIcon({ size = 22 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

// ── Main App ────────────────────────────────────────────────
export default function App() {
  const [quantities, setQuantities] = useState<Record<number, number>>(() =>
    Object.fromEntries(CONFIG.drinks.map((d) => [d.id, 0])),
  );

  const handleIncrement = useCallback((id: number) => {
    setQuantities((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  }, []);

  const handleDecrement = useCallback((id: number) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(0, (prev[id] ?? 0) - 1),
    }));
  }, []);

  // Derived values (no useEffect needed)
  const total = CONFIG.drinks.reduce(
    (sum, drink) => sum + drink.price * (quantities[drink.id] ?? 0),
    0,
  );

  const itemCount = CONFIG.drinks.reduce(
    (sum, drink) => sum + (quantities[drink.id] ?? 0),
    0,
  );

  const handleWhatsAppOrder = () => {
    const selectedLines = CONFIG.drinks
      .filter((d) => (quantities[d.id] ?? 0) > 0)
      .map((d) => {
        const qty = quantities[d.id];
        return `- ${d.name} x${qty} = ${CONFIG.currency}${d.price * qty}`;
      });

    const message = [
      "Hello! I'd like to order:",
      ...selectedLines,
      `Total: ${CONFIG.currency}${total}`,
    ].join("\n");

    const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen flex flex-col">
      {/* ── Header ──────────────────────────────────────────── */}
      <header className="stall-gradient-header text-white relative overflow-hidden">
        {/* Decorative circles */}
        <div
          className="absolute -top-10 -right-10 w-48 h-48 rounded-full opacity-20"
          style={{ background: "oklch(1 0 0 / 0.15)" }}
        />
        <div
          className="absolute -bottom-8 -left-8 w-36 h-36 rounded-full opacity-15"
          style={{ background: "oklch(0.62 0.17 145 / 0.4)" }}
        />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 text-center">
          {/* Stall icon */}
          <motion.div
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4 shadow-lg"
            style={{ background: "oklch(1 0 0 / 0.2)" }}
            initial={{ scale: 0, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <span className="text-3xl" role="img" aria-label="drink">
              🥤
            </span>
          </motion.div>

          <motion.h1
            className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            {CONFIG.stallName}
          </motion.h1>

          <motion.p
            className="mt-2 text-sm sm:text-base font-medium"
            style={{ color: "oklch(1 0 0 / 0.85)" }}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            {CONFIG.tagline}
          </motion.p>

          {/* Item count indicator */}
          <AnimatePresence>
            {itemCount > 0 && (
              <motion.div
                className="inline-flex items-center gap-2 mt-4 px-4 py-2 rounded-full text-sm font-semibold"
                style={{ background: "oklch(1 0 0 / 0.2)", color: "white" }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
              >
                <span>🛒</span>
                <span>
                  {itemCount} item{itemCount !== 1 ? "s" : ""} in cart
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* ── Main content ──────────────────────────────────── */}
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 py-8 pb-32">
        {/* Section label */}
        <div className="flex items-center gap-3 mb-6">
          <div
            className="h-1 w-8 rounded-full"
            style={{ background: "oklch(0.68 0.18 55)" }}
          />
          <h2
            className="text-sm font-bold uppercase tracking-widest"
            style={{ color: "oklch(0.55 0.12 55)" }}
          >
            Choose your drinks
          </h2>
          <div
            className="h-1 flex-1 rounded-full"
            style={{ background: "oklch(0.88 0.06 70)" }}
          />
        </div>

        {/* Drinks grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {CONFIG.drinks.map((drink, index) => (
            <DrinkCard
              key={drink.id}
              drink={drink}
              quantity={quantities[drink.id] ?? 0}
              index={index}
              onIncrement={handleIncrement}
              onDecrement={handleDecrement}
              currency={CONFIG.currency}
            />
          ))}
        </div>
      </main>

      {/* ── Footer ────────────────────────────────────────── */}
      <footer className="text-center py-5 text-xs text-muted-foreground border-t border-border">
        © {currentYear}.{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 hover:text-foreground transition-colors"
        >
          Built with ❤️ using caffeine.ai
        </a>
      </footer>

      {/* ── Sticky bottom order bar ────────────────────────── */}
      <AnimatePresence>
        {total > 0 && (
          <motion.div
            className="fixed bottom-0 left-0 right-0 z-50 bottom-bar-blur"
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
              {/* Total display */}
              <div data-ocid="order.total_display" className="flex flex-col">
                <span className="text-xs font-medium text-muted-foreground leading-none mb-0.5">
                  Total ({itemCount} item{itemCount !== 1 ? "s" : ""})
                </span>
                <motion.span
                  key={total}
                  className="text-2xl font-black leading-tight"
                  style={{ color: "oklch(0.35 0.1 50)" }}
                  initial={{ scale: 1.15 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 500, damping: 25 }}
                >
                  {CONFIG.currency}
                  {total}
                </motion.span>
              </div>

              {/* WhatsApp CTA */}
              <motion.button
                type="button"
                data-ocid="order.whatsapp_button"
                onClick={handleWhatsAppOrder}
                className="flex items-center gap-2.5 px-5 py-3 rounded-2xl text-white font-bold text-sm shadow-lg transition-all duration-150 active:scale-95"
                style={{ background: "oklch(0.55 0.19 145)" }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
              >
                <WhatsAppIcon size={20} />
                <span>Order on WhatsApp</span>
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
