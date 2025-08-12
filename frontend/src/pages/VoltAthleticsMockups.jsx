import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  ShoppingBag,
  Users,
  ShoppingCart,
  User,
  Filter,
  SlidersHorizontal,
  Star,
  Heart,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  MessageSquare,
  Share2,
  Plus,
  Minus,
} from "lucide-react";

const ACCENT = "#E8FF1A"; // Electric yellow

const productImages = {
  voltRunner: [
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1200&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1542291025-7eec264c27f1?w=1200&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1520975928316-56c28ad2707b?w=1200&q=80&auto=format&fit=crop",
  ],
};

const catalog = [
  {
    id: "volt-runner",
    name: "VOLT Runner Pro",
    price: 159.0,
    rating: 4.7,
    tags: ["shoes", "running"],
    colors: ["#111111", "#FFFFFF", "#FF3B30", "#1E90FF"],
    sizes: [6, 7, 8, 9, 10, 11, 12],
    images: productImages.voltRunner,
  },
  {
    id: "volt-hoodie",
    name: "VOLT Flex Hoodie",
    price: 99.0,
    rating: 4.6,
    tags: ["apparel", "hoodie"],
    colors: ["#111111", "#FFFFFF"],
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [
      "https://images.unsplash.com/photo-1543087903-1ac2ec7aa8c5?w=1200&q=80&auto=format&fit=crop",
    ],
  },
  {
    id: "volt-duffel",
    name: "VOLT Urban Duffel",
    price: 79.0,
    rating: 4.4,
    tags: ["accessories", "bag"],
    colors: ["#111111", "#FFFFFF", "#E8FF1A"],
    sizes: ["OS"],
    images: [
      "https://images.unsplash.com/photo-1520975928316-56c28ad2707b?w=1200&q=80&auto=format&fit=crop",
    ],
  },
];

const communityPosts = [
  {
    id: 1,
    author: "Maya C.",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=256&q=80&auto=format&fit=crop",
    image:
      "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=1200&q=80&auto=format&fit=crop",
    text: "Chased a new PR today. VOLT on my feet, fire in my lungs.",
    likes: 1204,
    comments: 87,
  },
  {
    id: 2,
    author: "Kenji R.",
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=256&q=80&auto=format&fit=crop",
    image:
      "https://images.unsplash.com/photo-1521417531039-96e0dcf4f6d9?w=1200&q=80&auto=format&fit=crop",
    text: "Night runs hit different in the city glow.",
    likes: 842,
    comments: 41,
  },
  {
    id: 3,
    author: "VOLT Athletics",
    avatar:
      "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?w=256&q=80&auto=format&fit=crop",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1200&q=80&auto=format&fit=crop",
    text: "Community workout this Saturday – riverfront stairs. Be there.",
    likes: 1950,
    comments: 156,
  },
];

function TabIcon({ name, active }) {
  const cls = "w-6 h-6";
  const stroke = active ? "stroke-[3]" : "stroke-[2.25]";
  const common = `${cls} ${stroke}`;
  switch (name) {
    case "Home":
      return <Home className={common} />;
    case "Shop":
      return <ShoppingBag className={common} />;
    case "Community":
      return <Users className={common} />;
    case "Cart":
      return <ShoppingCart className={common} />;
    case "Profile":
      return <User className={common} />;
    default:
      return null;
  }
}

function PhoneShell({ children, mode }) {
  return (
    <div
      className={`relative mx-auto rounded-[3rem] p-3 shadow-2xl ring-1 ring-black/10 ${
        mode === "dark" ? "bg-neutral-900" : "bg-white"
      }`}
      style={{ width: 390, height: 844 }}
    >
      {/* Notch */}
      <div className="absolute left-1/2 top-3 h-6 w-40 -translate-x-1/2 rounded-full bg-black/80" />
      {/* Screen */}
      <div
        className={`relative mt-8 h-[780px] overflow-hidden rounded-[2rem] ${
          mode === "dark" ? "bg-black" : "bg-neutral-50"
        }`}
      >
        {children}
      </div>
    </div>
  );
}

function HeroBanner() {
  return (
    <div className="relative">
      <div className="absolute inset-0">
        <div
          className="absolute -top-24 -right-24 h-72 w-72 rotate-12 rounded-full"
          style={{
            background: `radial-gradient(closest-side, ${ACCENT}, transparent)`,
          }}
        />
        <div
          className="absolute -bottom-24 -left-24 h-72 w-72 -rotate-12 rounded-full"
          style={{
            background: `radial-gradient(closest-side, ${ACCENT}, transparent)`,
          }}
        />
      </div>
      <div className="relative grid grid-cols-5 gap-3 p-4">
        <div className="col-span-3">
          <div className="text-[11px] uppercase tracking-widest text-black/60 dark:text-white/60">
            VOLT Athletics
          </div>
          <h1 className="mt-1 text-3xl font-extrabold leading-tight text-black dark:text-white">
            Push the <span className="px-1" style={{ backgroundColor: ACCENT }}>Limit</span>.
          </h1>
          <p className="mt-2 text-sm text-black/70 dark:text-white/70">
            Engineered for speed, durability, and city grit.
          </p>
          <div className="mt-4 flex gap-2">
            <button className="rounded-xl bg-black px-4 py-2 text-sm font-bold text-white shadow active:scale-[0.99] dark:bg-white dark:text-black">
              Shop Now
            </button>
            <button className="rounded-xl border border-black px-4 py-2 text-sm font-semibold text-black active:scale-[0.99] dark:border-white dark:text-white">
              Explore
            </button>
          </div>
        </div>
        <div className="col-span-2 flex items-end justify-end">
          <motion.img
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 120, damping: 15 }}
            src="https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80&auto=format&fit=crop"
            alt="Featured shoe"
            className="h-40 w-40 rounded-2xl object-cover shadow-xl"
          />
        </div>
      </div>
    </div>
  );
}

function FeaturedRow({ onOpen }) {
  return (
    <div className="mt-1 space-y-3 p-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-black dark:text-white">Featured</h2>
        <button className="text-xs font-semibold text-black/60 underline underline-offset-2 dark:text-white/70">
          See all
        </button>
      </div>
      <div className="no-scrollbar flex gap-3 overflow-x-auto">
        {catalog.map((p) => (
          <motion.div
            key={p.id}
            whileTap={{ scale: 0.98 }}
            className="min-w-[180px] rounded-2xl bg-white p-3 shadow-sm ring-1 ring-black/5 dark:bg-neutral-900 dark:ring-white/10"
            onClick={() => onOpen(p)}
          >
            <div className="relative">
              <img src={p.images[0]} alt={p.name} className="h-28 w-full rounded-xl object-cover" />
              <div className="absolute left-2 top-2 rounded-full bg-black/80 px-2 py-1 text-[10px] font-bold text-white dark:bg-white/90 dark:text-black">
                NEW
              </div>
            </div>
            <div className="mt-2 flex items-start justify-between">
              <div>
                <div className="text-sm font-bold text-black dark:text-white">{p.name}</div>
                <div className="mt-0.5 flex items-center gap-1 text-[11px] text-black/60 dark:text-white/60">
                  <Star className="h-3.5 w-3.5 fill-current" /> {p.rating}
                </div>
              </div>
              <div className="text-sm font-extrabold" style={{ color: ACCENT }}>
                ${p.price.toFixed(0)}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function Shop({ onOpen }) {
  const [activeCat, setActiveCat] = useState("all");
  const [sort, setSort] = useState("popular");
  const filtered = useMemo(
    () => catalog.filter((p) => (activeCat === "all" ? true : p.tags.includes(activeCat))),
    [activeCat]
  );
  return (
    <div className="h-full">
      <div className="sticky top-0 z-10 flex items-center justify-between bg-white/70 p-4 backdrop-blur dark:bg-black/50">
        <div className="flex gap-2">
          {[
            { k: "all", label: "All" },
            { k: "shoes", label: "Shoes" },
            { k: "apparel", label: "Apparel" },
            { k: "accessories", label: "Accessories" },
          ].map((c) => (
            <button
              key={c.k}
              onClick={() => setActiveCat(c.k)}
              className={`rounded-full px-3 py-1 text-xs font-bold ${
                activeCat === c.k
                  ? "bg-black text-white dark:bg-white dark:text-black"
                  : "bg-black/5 text-black dark:bg-white/10 dark:text-white"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button className="rounded-full border border-black/20 p-2 dark:border-white/20" title="Filter">
            <Filter className="h-4 w-4" />
          </button>
          <button className="rounded-full border border-black/20 p-2 dark:border-white/20" title="Sort">
            <SlidersHorizontal className="h-4 w-4" />
          </button>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 p-4">
        {filtered.map((p) => (
          <motion.div
            key={p.id}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="rounded-2xl bg-white p-3 shadow-sm ring-1 ring-black/5 dark:bg-neutral-900 dark:ring-white/10"
            onClick={() => onOpen(p)}
          >
            <img src={p.images[0]} alt={p.name} className="h-28 w-full rounded-xl object-cover" />
            <div className="mt-2 text-sm font-bold text-black dark:text-white">{p.name}</div>
            <div className="text-xs text-black/60 dark:text-white/60">{p.tags.join(" • ")}</div>
            <div className="mt-1 font-extrabold" style={{ color: ACCENT }}>
              ${p.price.toFixed(0)}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function DragRotateViewer({ images }) {
  const [idx, setIdx] = useState(0);
  const onDrag = (e, info) => {
    const delta = info.offset.x;
    if (Math.abs(delta) > 40) {
      setIdx((prev) => (delta > 0 ? (prev - 1 + images.length) % images.length : (prev + 1) % images.length));
    }
  };
  return (
    <motion.div drag="x" dragConstraints={{ left: 0, right: 0 }} onDragEnd={onDrag} className="relative">
      <img src={images[idx]} alt="product angle" className="h-64 w-full rounded-2xl object-cover shadow-lg" />
      <div className="pointer-events-none absolute bottom-2 right-2 rounded-full bg-black/70 px-2 py-1 text-[10px] font-bold text-white backdrop-blur dark:bg-white/80 dark:text-black">
        Drag to rotate
      </div>
    </motion.div>
  );
}

function ProductDetail({ product, onBack }) {
  const [color, setColor] = useState(product.colors[0]);
  const [size, setSize] = useState(product.sizes[0]);
  const [qty, setQty] = useState(1);
  return (
    <div className="h-full overflow-y-auto">
      <div className="sticky top-0 z-10 flex items-center justify-between bg-white/70 p-3 backdrop-blur dark:bg-black/50">
        <button onClick={onBack} className="rounded-full border border-black/20 p-2 dark:border-white/20">
          <ChevronLeft className="h-5 w-5" />
        </button>
        <div className="text-sm font-bold text-black dark:text-white">{product.name}</div>
        <button className="rounded-full border border-black/20 p-2 dark:border-white/20">
          <Heart className="h-5 w-5" />
        </button>
      </div>

      <div className="space-y-4 p-4">
        <DragRotateViewer images={product.images} />
        <div className="flex items-center justify-between">
          <div className="text-2xl font-extrabold text-black dark:text-white">${product.price.toFixed(0)}</div>
          <div className="flex items-center gap-1 text-sm text-black/70 dark:text-white/70">
            <Star className="h-4 w-4" /> {product.rating}
          </div>
        </div>

        {/* Color variants */}
        <div>
          <div className="text-xs font-semibold uppercase tracking-wide text-black/60 dark:text-white/60">Color</div>
          <div className="mt-2 flex gap-2">
            {product.colors.map((c) => (
              <button
                key={c}
                onClick={() => setColor(c)}
                className="h-8 w-8 rounded-full"
                style={{ backgroundColor: c, boxShadow: color === c ? `0 0 0 3px ${ACCENT}` : "0 0 0 0 transparent" }}
                aria-label={`choose color ${c}`}
              />
            ))}
          </div>
        </div>

        {/* Size selector */}
        <div>
          <div className="text-xs font-semibold uppercase tracking-wide text-black/60 dark:text-white/60">Size</div>
          <div className="mt-2 flex flex-wrap gap-2">
            {product.sizes.map((s) => (
              <button
                key={s}
                onClick={() => setSize(s)}
                className={`rounded-xl px-3 py-2 text-sm font-bold ring-1 ${
                  size === s
                    ? "bg-black text-white ring-black dark:bg-white dark:text-black dark:ring-white"
                    : "bg-white text-black ring-black/10 dark:bg-neutral-900 dark:text-white dark:ring-white/10"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Quantity + Add to cart */}
        <div className="flex items-center justify-between rounded-2xl bg-white p-3 shadow-sm ring-1 ring-black/5 dark:bg-neutral-900 dark:ring-white/10">
          <div className="flex items-center gap-2">
            <button onClick={() => setQty(Math.max(1, qty - 1))} className="rounded-full border border-black/20 p-2 dark:border-white/20">
              <Minus className="h-4 w-4" />
            </button>
            <div className="w-8 text-center text-sm font-bold text-black dark:text-white">{qty}</div>
            <button onClick={() => setQty(qty + 1)} className="rounded-full border border-black/20 p-2 dark:border-white/20">
              <Plus className="h-4 w-4" />
            </button>
          </div>
          <button className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-extrabold text-black" style={{ backgroundColor: ACCENT }}>
            <ShoppingCart className="h-4 w-4" /> Add to cart
          </button>
        </div>

        <div className="rounded-2xl bg-black p-4 text-white dark:bg-white dark:text-black">
          <div className="text-sm font-bold">Performance DNA</div>
          <ul className="mt-2 list-disc pl-5 text-xs opacity-90">
            <li>Responsive VoltFoam midsole for explosive toe-off</li>
            <li>GripMax outsole for urban traction</li>
            <li>Engineered mesh for breathability</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function Community() {
  return (
    <div className="h-full overflow-y-auto p-4">
      {communityPosts.map((post) => (
        <div
          key={post.id}
          className="mb-4 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5 dark:bg-neutral-900 dark:ring-white/10"
        >
          <div className="flex items-center gap-3 p-3">
            <img src={post.avatar} alt={post.author} className="h-8 w-8 rounded-full object-cover" />
            <div className="text-sm font-bold text-black dark:text-white">{post.author}</div>
            <div className="ml-auto rounded-full bg-black/10 px-2 py-1 text-[10px] font-bold text-black dark:bg-white/10 dark:text-white">
              Community
            </div>
          </div>
          <img src={post.image} alt="post" className="h-48 w-full object-cover" />
          <div className="space-y-2 p-3">
            <p className="text-sm text-black dark:text-white">{post.text}</p>
            <div className="flex items-center gap-4 text-xs text-black/70 dark:text-white/70">
              <button className="flex items-center gap-1">
                <Heart className="h-4 w-4" /> {post.likes}
              </button>
              <button className="flex items-center gap-1">
                <MessageSquare className="h-4 w-4" /> {post.comments}
              </button>
              <button className="ml-auto flex items-center gap-1">
                <Share2 className="h-4 w-4" /> Share
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function Profile() {
  return (
    <div className="h-full overflow-y-auto">
      <div className="relative flex items-center gap-3 p-4">
        <img
          src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=256&q=80&auto=format&fit=crop"
          className="h-14 w-14 rounded-full object-cover"
          alt="profile"
        />
        <div>
          <div className="text-base font-extrabold text-black dark:text-white">Alex Rivera</div>
          <div className="text-xs text-black/60 dark:text-white/60">Since 2024 • Level 7</div>
        </div>
        <div className="ml-auto rounded-full px-2 py-1 text-[10px] font-bold" style={{ backgroundColor: ACCENT }}>
          VOLT+
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 p-4">
        {[
          { k: "KM", v: 327 },
          { k: "Sessions", v: 142 },
          { k: "Streak", v: 18 },
        ].map((s) => (
          <div
            key={s.k}
            className="rounded-2xl bg-white p-4 text-center shadow-sm ring-1 ring-black/5 dark:bg-neutral-900 dark:ring-white/10"
          >
            <div className="text-2xl font-extrabold text-black dark:text-white">{s.v}</div>
            <div className="text-[11px] font-semibold uppercase tracking-wide text-black/60 dark:text-white/60">
              {s.k}
            </div>
          </div>
        ))}
      </div>

      {/* Order History */}
      <div className="space-y-2 p-4">
        <div className="text-sm font-bold text-black dark:text-white">Recent Orders</div>
        {[catalog[0], catalog[1]].map((p) => (
          <div
            key={p.id}
            className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-sm ring-1 ring-black/5 dark:bg-neutral-900 dark:ring-white/10"
          >
            <img src={p.images[0]} className="h-14 w-14 rounded-xl object-cover" alt={p.name} />
            <div className="text-sm font-semibold text-black dark:text-white">
              {p.name}
              <div className="text-[11px] text-black/60 dark:text-white/60">
                Delivered • {new Date().toLocaleDateString()}
              </div>
            </div>
            <div className="ml-auto text-sm font-extrabold" style={{ color: ACCENT }}>
              ${p.price.toFixed(0)}
            </div>
          </div>
        ))}
      </div>

      {/* Wishlist */}
      <div className="space-y-2 p-4">
        <div className="text-sm font-bold text-black dark:text-white">Wishlist</div>
        <div className="no-scrollbar flex gap-3 overflow-x-auto">
          {catalog.map((p) => (
            <div
              key={p.id}
              className="min-w-[160px] rounded-2xl bg-white p-3 shadow-sm ring-1 ring-black/5 dark:bg-neutral-900 dark:ring-white/10"
            >
              <img src={p.images[0]} className="h-24 w-full rounded-xl object-cover" alt={p.name} />
              <div className="mt-1 text-xs font-bold text-black dark:text-white">{p.name}</div>
              <button className="mt-2 w-full rounded-xl bg-black py-2 text-xs font-bold text-white active:scale-[0.99] dark:bg-white dark:text-black">
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Cart() {
  return (
    <div className="flex h-full flex-col p-4">
      <div className="text-base font-extrabold text-black dark:text-white">Your Cart</div>
      <div className="mt-3 flex-1 space-y-2">
        <div className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-sm ring-1 ring-black/5 dark:bg-neutral-900 dark:ring-white/10">
          <img src={catalog[0].images[0]} className="h-14 w-14 rounded-xl object-cover" alt="cart item" />
          <div className="text-sm font-semibold text-black dark:text-white">
            {catalog[0].name}
            <div className="text-[11px] text-black/60 dark:text-white/60">Size 9 • Black</div>
          </div>
          <div className="ml-auto text-sm font-extrabold" style={{ color: ACCENT }}>
            ${catalog[0].price.toFixed(0)}
          </div>
        </div>
      </div>
      <div className="mt-auto space-y-3">
        <div className="flex items-center justify-between text-sm text-black dark:text-white">
          <span>Subtotal</span>
          <span className="font-bold">${catalog[0].price.toFixed(0)}</span>
        </div>
        <button className="w-full rounded-xl px-4 py-3 text-sm font-extrabold text-black" style={{ backgroundColor: ACCENT }}>
          Checkout
        </button>
      </div>
    </div>
  );
}

function HomeScreen({ onOpen }) {
  return (
    <div className="h-full overflow-y-auto">
      <HeroBanner />
      <FeaturedRow onOpen={onOpen} />
      {/* Lifestyle strip */}
      <div className="no-scrollbar mb-4 flex gap-3 overflow-x-auto p-4">
        {[
          "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1200&q=80&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1600180758890-6b94519a8ba6?w=1200&q=80&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1534367610401-9f51d2b6e3f1?w=1200&q=80&auto=format&fit=crop",
        ].map((src, i) => (
          <img key={i} src={src} className="h-24 w-40 flex-none rounded-2xl object-cover" alt="lifestyle" />
        ))}
      </div>
    </div>
  );
}

function BottomTab({ tab, setTab, mode }) {
  const tabs = ["Home", "Shop", "Community", "Cart", "Profile"];
  return (
    <div
      className={`absolute bottom-0 left-0 right-0 m-3 rounded-[1.25rem] p-2 shadow-lg ring-1 ${
        mode === "dark" ? "bg-neutral-900 ring-white/10" : "bg-white ring-black/5"
      }`}
    >
      <div className="grid grid-cols-5 gap-1">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`group flex flex-col items-center gap-1 rounded-xl py-2 ${
              tab === t ? "bg-black text-white dark:bg-white dark:text-black" : "text-black dark:text-white"
            }`}
          >
            <TabIcon name={t} active={tab === t} />
            <span className={`text-[10px] font-bold tracking-wide ${tab === t ? "opacity-100" : "opacity-70"}`}>
              {t}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

function AppPhone({ mode }) {
  const [tab, setTab] = useState("Home");
  const [product, setProduct] = useState(null);
  const openProduct = (p) => setProduct(p);
  const closeProduct = () => setProduct(null);

  return (
    <PhoneShell mode={mode}>
      <div className={`${mode === "dark" ? "dark" : ""} h-full w-full`}>
        {/* App header */}
        <div className="sticky top-0 z-20 flex items-center justify-between bg-transparent p-4">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-md" style={{ backgroundColor: ACCENT }} />
            <div className="text-sm font-extrabold tracking-widest text-black dark:text-white">VOLT</div>
          </div>
          <div className="flex items-center gap-2">
            <button className="rounded-full bg-black/10 px-2 py-1 text-[10px] font-bold text-black dark:bg-white/10 dark:text-white">
              VOLT+
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {product ? (
            <motion.div
              key="product"
              initial={{ x: 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -40, opacity: 0 }}
              transition={{ type: "spring", stiffness: 160, damping: 20 }}
              className="h-full"
            >
              <ProductDetail product={product} onBack={closeProduct} />
            </motion.div>
          ) : tab === "Home" ? (
            <motion.div
              key="home"
              initial={{ x: 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -40, opacity: 0 }}
              transition={{ type: "spring", stiffness: 160, damping: 20 }}
              className="h-full"
            >
              <HomeScreen onOpen={openProduct} />
            </motion.div>
          ) : tab === "Shop" ? (
            <motion.div
              key="shop"
              initial={{ x: 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -40, opacity: 0 }}
              transition={{ type: "spring", stiffness: 160, damping: 20 }}
              className="h-full"
            >
              <Shop onOpen={openProduct} />
            </motion.div>
          ) : tab === "Community" ? (
            <motion.div
              key="community"
              initial={{ x: 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -40, opacity: 0 }}
              transition={{ type: "spring", stiffness: 160, damping: 20 }}
              className="h-full"
            >
              <Community />
            </motion.div>
          ) : tab === "Cart" ? (
            <motion.div
              key="cart"
              initial={{ x: 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -40, opacity: 0 }}
              transition={{ type: "spring", stiffness: 160, damping: 20 }}
              className="h-full"
            >
              <Cart />
            </motion.div>
          ) : (
            <motion.div
              key="profile"
              initial={{ x: 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -40, opacity: 0 }}
              transition={{ type: "spring", stiffness: 160, damping: 20 }}
              className="h-full"
            >
              <Profile />
            </motion.div>
          )}
        </AnimatePresence>

        <BottomTab tab={tab} setTab={setTab} mode={mode} />
      </div>
    </PhoneShell>
  );
}

export default function VoltAthleticsMockups() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-white via-neutral-50 to-neutral-100 p-6 dark:from-neutral-950 dark:via-black dark:to-neutral-900">
      {/* Header */}
      <div className="mx-auto mb-6 flex max-w-6xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div
            className="inline-block rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-widest"
            style={{ backgroundColor: ACCENT }}
          >
            Premium
          </div>
          <h1 className="mt-2 text-3xl font-black leading-tight text-black dark:text-white">
            VOLT Athletics – Mobile UI/UX Concepts
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-black/70 dark:text-white/70">
            Bold, minimal, and energetic. Designed for young athletes and urban movers. Explore light and dark modes below.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-black/70 dark:text-white/70">
          <Sparkles className="h-4 w-4" /> Micro-animations • Swipe gestures • 3D product drag
        </div>
      </div>

      {/* Two phones: Light + Dark */}
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-6 md:grid-cols-2">
        <div>
          <div className="mb-2 text-sm font-bold text-black/80 dark:text-white/80">Light Mode</div>
          <AppPhone mode="light" />
        </div>
        <div>
          <div className="mb-2 text-sm font-bold text-black/80 dark:text-white/80">Dark Mode</div>
          <AppPhone mode="dark" />
        </div>
      </div>

      {/* Footer note */}
      <div className="mx-auto mt-8 max-w-3xl text-center text-xs text-black/60 dark:text-white/60">
        Typography: Heavy sans for headlines, clean body for readability. Imagery: high-energy athlete lifestyle. Color: deep black + white with electric yellow accent ({ACCENT}).
      </div>
    </div>
  );
}