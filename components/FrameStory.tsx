"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { STORY_CLIPS, framePath } from "@/lib/story";
import { getProduct } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { formatNaira } from "@/lib/format";
import Magnetic from "./Magnetic";

const CLIP_COUNT = STORY_CLIPS.length;
const FADE = 0.12; // last part of each clip crossfades into the next one

// Each wordmark letter gets its own direction when the cup blows apart.
function blastLetters(word: string, side: -1 | 1) {
  return word.split("").map((ch, i) => {
    const outward = side === -1 ? word.length - 1 - i : i; // letters nearest the cup move first
    return {
      ch,
      x: side * (180 + (word.length - outward) * 70 + ((i * 37) % 60)),
      y: -140 - ((i * 53 + (side === 1 ? 40 : 0)) % 160),
      r: side * (18 + ((i * 29) % 30)),
    };
  });
}

function Wordmark({ className }: { className: string }) {
  return (
    <span className={className} aria-hidden>
      {(["BING", "CHUN"] as const).map((word, w) => (
        <span key={word} className="inline-block whitespace-nowrap" data-word={w}>
          {blastLetters(word, w === 0 ? -1 : 1).map((l, i) => (
            <span
              key={i}
              data-blast
              data-bx={l.x}
              data-by={l.y}
              data-br={l.r}
              className="inline-block will-change-transform"
            >
              {l.ch}
            </span>
          ))}
        </span>
      ))}
    </span>
  );
}

export default function FrameStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [loaded, setLoaded] = useState(0);
  const [ready, setReady] = useState(false);
  const add = useCart((s) => s.add);
  const hero = getProduct("ice-cream-black-tea")!;

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    const stage = stageRef.current;
    const textLayer = textRef.current;
    if (!canvas || !section || !stage || !textLayer) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let cancelled = false;
    const state = { p: 0 };
    const images: (HTMLImageElement | undefined)[][] = STORY_CLIPS.map((c) => new Array(c.frames));
    const done: boolean[][] = STORY_CLIPS.map((c) => new Array(c.frames).fill(false));

    // ---------- drawing ----------
    const nearest = (ci: number, fi: number) => {
      const n = STORY_CLIPS[ci].frames;
      for (let d = 0; d < n; d++) {
        if (fi - d >= 0 && done[ci][fi - d]) return images[ci][fi - d]!;
        if (fi + d < n && done[ci][fi + d]) return images[ci][fi + d]!;
      }
      return null;
    };

    const drawCover = (img: HTMLImageElement, alpha = 1) => {
      const cw = canvas.width;
      const ch = canvas.height;
      const s = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
      const w = img.naturalWidth * s;
      const h = img.naturalHeight * s;
      ctx.globalAlpha = alpha;
      ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
      ctx.globalAlpha = 1;
    };

    const render = () => {
      const seg = Math.min(state.p, 0.99999) * CLIP_COUNT;
      const ci = Math.floor(seg);
      const local = seg - ci;
      const clip = STORY_CLIPS[ci];
      const img = nearest(ci, Math.round(local * (clip.frames - 1)));
      if (img) drawCover(img);

      const fading = local > 1 - FADE && ci < CLIP_COUNT - 1;
      if (fading) {
        const next = nearest(ci + 1, 0);
        if (next) drawCover(next, (local - (1 - FADE)) / FADE);
      }

      const tone = fading && local > 1 - FADE / 2 ? STORY_CLIPS[ci + 1].tone : clip.tone;
      if (document.documentElement.dataset.tone !== tone) document.documentElement.dataset.tone = tone;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      render();
    };

    // ---------- loading: first clip up front, the rest in the background ----------
    const load = (ci: number, fi: number) =>
      new Promise<void>((resolve) => {
        const img = new Image();
        img.decoding = "async";
        img.onload = () => {
          done[ci][fi] = true;
          resolve();
        };
        img.onerror = () => resolve();
        img.src = framePath(STORY_CLIPS[ci].key, fi);
        images[ci][fi] = img;
      });

    (async () => {
      const first = STORY_CLIPS[0].frames;
      let count = 0;
      await Promise.all(
        Array.from({ length: first }, (_, i) =>
          load(0, i).then(() => {
            if (cancelled) return;
            count++;
            setLoaded(count / first);
            render();
          })
        )
      );
      if (cancelled) return;
      setReady(true);
      for (let ci = 1; ci < CLIP_COUNT; ci++) {
        const n = STORY_CLIPS[ci].frames;
        for (let i = 0; i < n; i += 8) {
          await Promise.all(Array.from({ length: Math.min(8, n - i) }, (_, k) => load(ci, i + k)));
          if (cancelled) return;
          render();
        }
      }
    })();
    const giveUp = window.setTimeout(() => setReady(true), 9000);

    // ---------- scroll timeline ----------
    const gctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: section, start: "top top", end: "bottom bottom", scrub: 0.6 },
      });

      tl.to(state, { p: 1, duration: 1, onUpdate: render }, 0);

      // The wordmark blows apart with the cup.
      tl.to(
        "[data-blast]",
        {
          x: (_i: number, el: HTMLElement) => Number(el.dataset.bx),
          y: (_i: number, el: HTMLElement) => Number(el.dataset.by),
          rotate: (_i: number, el: HTMLElement) => Number(el.dataset.br),
          scale: 1.25,
          autoAlpha: 0,
          duration: 0.08,
          ease: "power2.in",
          stagger: 0.003,
        },
        0.012
      );
      tl.to("[data-hero-line]", { autoAlpha: 0, y: -24, duration: 0.03 }, 0.008);

      gsap.utils.toArray<HTMLElement>("[data-chapter]").forEach((el) => {
        const start = Number(el.dataset.in);
        const end = Number(el.dataset.out);
        tl.fromTo(el, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.03, ease: "power2.out" }, start);
        if (end < 1) tl.to(el, { autoAlpha: 0, y: -40, duration: 0.03, ease: "power2.in" }, end);
      });

      tl.fromTo(
        "[data-layer-label]",
        { autoAlpha: 0, x: 40 },
        { autoAlpha: 1, x: 0, duration: 0.03, stagger: 0.012, ease: "power2.out" },
        0.235
      ).to("[data-layer-label]", { autoAlpha: 0, x: 20, duration: 0.02, stagger: 0.005 }, 0.365);
    }, section);

    // ---------- mouse depth: footage drifts one way, type the other ----------
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let onMove: ((e: PointerEvent) => void) | null = null;
    if (fine && !reduce) {
      const sx = gsap.quickTo(stage, "x", { duration: 1, ease: "power3" });
      const sy = gsap.quickTo(stage, "y", { duration: 1, ease: "power3" });
      const tx = gsap.quickTo(textLayer, "x", { duration: 1.2, ease: "power3" });
      const ty = gsap.quickTo(textLayer, "y", { duration: 1.2, ease: "power3" });
      onMove = (e) => {
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        sx(nx * -22);
        sy(ny * -14);
        tx(nx * 26);
        ty(ny * 16);
      };
      window.addEventListener("pointermove", onMove);
    }

    resize();
    window.addEventListener("resize", resize);

    return () => {
      cancelled = true;
      window.clearTimeout(giveUp);
      window.removeEventListener("resize", resize);
      if (onMove) window.removeEventListener("pointermove", onMove);
      gctx.revert();
      delete document.documentElement.dataset.tone;
    };
  }, []);

  const chapter = "absolute bottom-10 left-5 right-5 max-w-lg invisible md:bottom-14 md:left-10";
  const dark = "text-foam [text-shadow:0_2px_30px_rgba(0,0,0,0.55)]";
  const h2 = "font-display text-[2.6rem] leading-[0.95] md:text-7xl";
  const body = "mt-4 max-w-md text-lg leading-relaxed md:text-xl";

  return (
    <>
      {/* Loader */}
      <div
        className={`fixed inset-0 z-[70] grid place-items-center bg-milk transition-opacity duration-700 ${
          ready ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
        aria-hidden={ready}
      >
        <div className="w-56 text-center">
          <p className="font-display text-5xl text-steep">Bing Chun</p>
          <div className="mt-6 h-[3px] w-full overflow-hidden rounded-full bg-steep/15">
            <div className="h-full bg-steep transition-[width] duration-200" style={{ width: `${Math.round(loaded * 100)}%` }} />
          </div>
          <p className="mt-3 text-sm tabular-nums text-steep/60">Filling the cup {Math.round(loaded * 100)}%</p>
        </div>
      </div>

      <section ref={sectionRef} className="relative h-[700vh]" aria-label="Inside a cup of Ice Cream Black Tea">
        <div className="sticky top-0 h-svh overflow-hidden bg-milk">
          <div ref={stageRef} className="absolute inset-0 scale-[1.06]">
            <canvas ref={canvasRef} className="h-full w-full" aria-hidden />
          </div>

          <div ref={textRef} className="pointer-events-none absolute inset-0">
            {/* Wordmark flanking the cup on wide screens, above it on phones */}
            <div className="absolute inset-0 hidden items-center justify-between px-[3vw] md:flex">
              <Wordmark className="contents font-display text-[9.5vw] leading-none text-steep [&>span]:w-[31%] [&>span:first-child]:text-right" />
            </div>
            <div className="absolute inset-x-0 top-[13%] flex justify-center gap-4 mix-blend-multiply md:hidden">
              <Wordmark className="contents font-display text-[19vw] leading-none text-steep" />
            </div>

            <div data-hero-line className="absolute bottom-10 left-5 max-w-sm md:bottom-14 md:left-10">
              <h1 className="text-xl font-medium leading-snug md:text-2xl">Ice cream, dropped into black tea.</h1>
              <p className="mt-3 flex items-center gap-3 text-sm text-steep/70">
                <span className="relative block h-6 w-[2px] overflow-hidden rounded bg-steep/20">
                  <span className="absolute inset-x-0 top-0 h-2 animate-[drip_1.6s_ease-in_infinite] bg-steep" />
                </span>
                Scroll to open the cup
              </p>
            </div>

            <div data-chapter data-in="0.07" data-out="0.17" className={chapter}>
              <h2 className={h2}>Pop the lid.</h2>
              <p className={body}>Every cup is built in layers, so you get each one on its own before they meet.</p>
            </div>

            <div data-chapter data-in="0.22" data-out="0.36" className={chapter}>
              <h2 className={h2}>Four layers, made that morning.</h2>
            </div>
            <ul className="absolute inset-y-0 right-10 hidden w-64 md:block" aria-label="Layers in the cup">
              {[
                { name: "Biscuit crumble and caramel", top: "33%" },
                { name: "Whipped cream", top: "47%" },
                { name: "Vanilla ice cream", top: "66%" },
                { name: "Black tea, brewed strong", top: "86%" },
              ].map((l) => (
                <li key={l.name} data-layer-label className="invisible absolute flex items-center gap-3" style={{ top: l.top }}>
                  <span className="h-[1.5px] w-12 bg-steep/50" />
                  <span className="text-[1.05rem] font-medium">{l.name}</span>
                </li>
              ))}
            </ul>

            <div data-chapter data-in="0.43" data-out="0.56" className={`${chapter} ${dark}`}>
              <h2 className={h2}>All the way down.</h2>
              <p className={body}>Through the cream, past the scoop, into tea strong enough to hold its own.</p>
            </div>

            <div data-chapter data-in="0.63" data-out="0.76" className={`${chapter} ${dark}`}>
              <h2 className={h2}>Then it melts in.</h2>
              <p className={body}>Leave it a minute and the ice cream marbles through the tea. Every sip tastes a little different.</p>
            </div>

            <div data-chapter data-in="0.86" data-out="1" className={`${chapter} pointer-events-auto`}>
              <h2 className={h2}>Built fresh, every cup.</h2>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Magnetic>
                  <button
                    type="button"
                    onClick={() => add({ slug: hero.slug, size: "regular", addOns: [] })}
                    className="rounded-full bg-steep px-7 py-4 font-medium text-foam transition-colors hover:bg-amber"
                  >
                    Order one for {formatNaira(hero.price)}
                  </button>
                </Magnetic>
                <Link href="#menu" className="rounded-full border-[1.5px] border-steep px-7 py-[0.9rem] font-medium">
                  See every flavour
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
