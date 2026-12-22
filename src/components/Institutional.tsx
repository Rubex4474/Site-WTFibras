"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { products } from "@/lib/products";
import { cn } from "@/lib/utils";
import { Counter } from "./Counter";
import { ProductVideoCard } from "./ProductVideoCard";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0 },
};

export function Institutional() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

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
    <section className="relative overflow-hidden bg-cream py-28 md:py-36">
      <div
        className="pointer-events-none absolute -left-40 top-0 h-[560px] w-[560px] rounded-full bg-brand-mist/40 blur-[140px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-32 bottom-0 h-[480px] w-[480px] rounded-full bg-brand-light/20 blur-[140px]"
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl px-6 md:px-10">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          transition={{ staggerChildren: 0.12 }}
          className="mx-auto max-w-2xl text-center"
        >
          <motion.span
            variants={fadeUp}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mb-5 inline-block text-[0.7rem] font-semibold uppercase tracking-widest2 text-brand"
          >
            A WT Fibras
          </motion.span>
          <motion.h2
            variants={fadeUp}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl italic leading-[1.05] text-brand-deep sm:text-5xl md:text-6xl"
          >
            Quem transforma o quintal em experiência
          </motion.h2>
          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-base leading-relaxed text-brand-deep/70 md:text-lg"
          >
            Há mais de 15 anos projetando e fabricando spas de hidromassagem
            em Vila Prudente, São Paulo. Cada peça sai da WT Fibras com 3 anos
            de garantia — porque um produto feito para durar precisa provar
            isso todos os dias.
          </motion.p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
          transition={{ staggerChildren: 0.15 }}
          className="mx-auto mt-20 grid max-w-3xl grid-cols-2 gap-8 md:grid-cols-3"
        >
          <motion.div variants={fadeUp} transition={{ duration: 0.7 }} className="text-center">
            <div className="font-display text-5xl italic text-brand md:text-6xl">
              <Counter to={15} suffix="+" />
            </div>
            <p className="mt-2 text-xs uppercase tracking-widest2 text-brand-deep/60">
              Anos de mercado
            </p>
          </motion.div>
          <motion.div variants={fadeUp} transition={{ duration: 0.7 }} className="text-center">
            <div className="font-display text-5xl italic text-brand md:text-6xl">
              <Counter to={3} suffix={" anos"} />
            </div>
            <p className="mt-2 text-xs uppercase tracking-widest2 text-brand-deep/60">
              De garantia
            </p>
          </motion.div>
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.7 }}
            className="col-span-2 text-center md:col-span-1"
          >
            <div className="font-display text-5xl italic text-brand md:text-6xl">
              <Counter to={products.filter((p) => p.category === "spa").length} />
            </div>
            <p className="mt-2 text-xs uppercase tracking-widest2 text-brand-deep/60">
              Modelos de spa
            </p>
          </motion.div>
        </motion.div>

        {/* Spas — no celular, carrossel horizontal com snap (o próximo card
            fica aparecendo na borda); a partir de sm, grade 2x2 */}
        <motion.div
          id="modelos"
          ref={scrollerRef}
          onScroll={handleScroll}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          transition={{ staggerChildren: 0.1 }}
          className="relative -mx-6 mt-16 flex scroll-mt-28 scroll-px-6 snap-x snap-mandatory items-start gap-4 overflow-x-auto px-6 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-auto sm:mt-24 sm:grid sm:max-w-4xl sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:gap-8"
        >
          {products.map((product) => (
            <ProductVideoCard
              key={product.slug}
              product={product}
              variants={fadeUp}
              className="w-[80%] shrink-0 snap-start sm:w-auto"
            />
          ))}
        </motion.div>

        {/* indicador de posição do carrossel (só no celular) */}
        <div className="mt-6 flex justify-center gap-2 sm:hidden">
          {products.map((product, i) => (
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
      </div>
    </section>
  );
}
