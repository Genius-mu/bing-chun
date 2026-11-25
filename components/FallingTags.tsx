"use client";

import { useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { Layer } from "@/lib/products";

// The cup's layers drop in as tags you can fling around.
export default function FallingTags({ layers }: { layers: Layer[] }) {
  const box = useRef<HTMLUListElement>(null);
  const reduce = useReducedMotion();
  const tilts = [-6, 4, -3, 7];

  return (
    <ul ref={box} className="relative mt-8 flex min-h-28 flex-wrap items-end gap-2 rounded-3xl" aria-label="What's in the cup">
      {layers.map((layer, i) => (
        <motion.li
          key={layer.name}
          drag={!reduce}
          dragConstraints={box}
          dragElastic={0.35}
          whileDrag={{ scale: 1.06, zIndex: 10 }}
          data-cursor
          initial={reduce ? false : { y: -320, rotate: tilts[i % 4] * 4, opacity: 0 }}
          animate={{ y: 0, rotate: tilts[i % 4], opacity: 1 }}
          transition={{ type: "spring", stiffness: 140, damping: 9, mass: 0.9, delay: 0.25 + i * 0.12 }}
          className="flex touch-none select-none items-center gap-2.5 rounded-full border-[1.5px] border-steep/15 bg-foam py-2 pl-2 pr-5 text-[0.95rem] shadow-[0_6px_18px_-10px_rgba(43,22,11,0.5)]"
        >
          <span className="h-6 w-6 rounded-full border border-steep/15" style={{ background: layer.color }} />
          {layer.name}
        </motion.li>
      ))}
    </ul>
  );
}
