"use client";

import { useRef, useState } from "react";
import { motion, type Variants } from "framer-motion";
import type { Product } from "@/lib/products";
import { cn } from "@/lib/utils";
import { ProductVideoCard } from "./ProductVideoCard";

// Uma categoria do catálogo (Spas, Banheiras, Ofurôs): título + cards.
// No celular, carrossel horizontal com snap (o próximo card fica aparecendo
// na borda); a partir de sm, grade de 2 colunas.
export function ProductGroup({
  title,
  items,
  variants,
}: {
  title: string;
  items: Product[];
  variants: Variants;
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const single = items.length === 1;
  const [open, setOpen] = useState<Set<number>>(() => new Set());

  // Cada card abre a própria ficha sozinho (pedido do cliente). A altura
  // igual na linha vem da grade (items-stretch) + botão no rodapé do card.
  const toggle = (i: number) => {
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  };

  // Vizinho na grade de 2 colunas: 0-1, 2-3, 4-5...
  const sameAsRowMate = (i: number) => {
    const mate = i % 2 === 0 ? i + 1 : i - 1;
    return mate < items.length && open.has(i) === open.has(mate);
  };

  // Card ativo = o que está mais perto da borda esquerda (posição de snap)
  const handleScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const padding = parseFloat(getComputedStyle(el).paddingLeft) || 0;
    let closest = 0;
    let best = Infinity;
    Array.from(el.children).forEach((child, i) => {
      const d = Math.abs(
        (child as HTMLElement).offsetLeft - padding - el.scrollLeft,
      );
      if (d < best) {
        best = d;
        closest = i;
      }
    });
    setActive(closest);
  };

  const goTo = (i: number) => {
    const el = scrollerRef.current;
    const child = el?.children[i] as HTMLElement | undefined;
    if (!el || !child) return;
    const padding = parseFloat(getComputedStyle(el).paddingLeft) || 0;
    el.scrollTo({ left: child.offsetLeft - padding, behavior: "smooth" });
  };

  return (
    <div>
      <div className="mb-6 flex items-center gap-4 sm:mx-auto sm:max-w-4xl">
        <h3 className="font-display text-2xl italic text-brand-deep sm:text-3xl">
          {title}
        </h3>
        <span className="h-px flex-1 bg-brand-deep/15" aria-hidden />
        <span className="text-[0.65rem] uppercase tracking-widest2 text-brand-deep/40">
          {items.length} {single ? "modelo" : "modelos"}
        </span>
      </div>

      <motion.div
        ref={scrollerRef}
        onScroll={handleScroll}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        transition={{ staggerChildren: 0.1 }}
        className={cn(
          "relative -mx-6 flex scroll-px-6 snap-x snap-mandatory items-start gap-4 overflow-x-auto px-6 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-auto sm:grid sm:items-start sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:gap-8",
          single ? "sm:max-w-md sm:grid-cols-1" : "sm:max-w-4xl sm:grid-cols-2",
        )}
      >
        {items.map((product, i) => (
          <ProductVideoCard
            key={product.slug}
            product={product}
            variants={variants}
            expanded={open.has(i)}
            onToggle={() => toggle(i)}
            className={cn(
              "w-[80%] shrink-0 snap-start sm:w-auto",
              // desktop: mesma altura só quando o vizinho de linha está no
              // mesmo estado (os dois abertos ou os dois fechados)
              sameAsRowMate(i) && "sm:self-stretch",
            )}
          />
        ))}
      </motion.div>

      {/* indicador de posição do carrossel (só no celular) */}
      {!single && (
        <div className="mt-6 flex justify-center gap-2 sm:hidden">
          {items.map((product, i) => (
            <button
              key={product.slug}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Ver ${product.name}`}
              aria-current={i === active}
              className={cn(
                "h-2 rounded-full transition-all duration-300",
                i === active ? "w-6 bg-brand" : "w-2 bg-brand-deep/20",
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
}
