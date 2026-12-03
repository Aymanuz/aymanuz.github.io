import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

// Figma: Portfolio › node 5274:3604 (home intro).
// Sizes are in em so every icon scales with the type.
// Greeting in the Figma mid grey (#898989); the statement itself in near-black so it stands out.
const light = "text-[#898989]";
const muted = "text-neutral-900";

function Avatar() {
  return (
    <span
      className="relative inline-flex size-[1.9em] shrink-0 rounded-full"
      style={{
        boxShadow:
          "0 13px 2.5px rgba(64,54,57,0.03), 0 7px 4px rgba(64,54,57,0.10), 0 3px 3px rgba(64,54,57,0.17), 0 1px 1.5px rgba(64,54,57,0.20)",
      }}
    >
      <img src="/hero/avatar.jpg" alt="" width={44} height={44} className="size-full rounded-full object-cover" />
      {/* Ring from the design: sits slightly outside the photo. */}
      <span className="pointer-events-none absolute -inset-[0.07em] rounded-full border-[0.08em] border-white shadow-[inset_0_0_0_1px_rgba(0,0,0,0.06)]" />
    </span>
  );
}

/** True on touch-first devices (no hover), so the map can show itself unfolded instead of waiting for a hover. */
function useNoHover() {
  const [noHover, setNoHover] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(hover: none)");
    const update = () => setNoHover(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return noHover;
}

/**
 * Folded map. With a mouse it unfolds on hover/focus and comes to the front to show Sweden.
 * On touch screens there is no hover, so it sits unfolded at avatar size by default; a tap still enlarges it.
 */
function SwedenMap() {
  const reduce = useReducedMotion();
  const noHover = useNoHover();
  return (
    <motion.span
      tabIndex={0}
      aria-label="Map of Sweden"
      className={`relative inline-flex h-[1.8em] ${noHover ? "w-[1.9em]" : "w-[2.7em]"} shrink-0 cursor-pointer items-center justify-center outline-none`}
      initial="rest"
      animate={noHover ? "flat" : "rest"}
      whileHover="open"
      whileFocus="open"
      style={{ zIndex: 1 }}
      // The shadow lives on this untransformed wrapper, not on the tilted map: a filter on a transformed
      // element makes browsers rasterize it flat and then rotate/skew/scale that bitmap, which blurs it.
      variants={{
        rest: { zIndex: 1, filter: "drop-shadow(0 0 0 rgba(16,40,90,0))" },
        flat: { zIndex: 1, filter: "drop-shadow(0 2px 4px rgba(16,40,90,0.18))" },
        open: { zIndex: 50, filter: "drop-shadow(0 19px 32px rgba(16,40,90,0.25))" },
      }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
    >
      {/* Laid out at the unfolded size (1.6em × 3.2) and shrunk at rest, so the open state renders at
          full resolution instead of upscaling a small bitmap (which looked pixelated on mobile Chromium). */}
      <motion.span
        className="block w-[5.12em] shrink-0"
        variants={{
          rest: { rotate: -33.69, skewX: 22.42, scaleY: 0.92, scale: 1 / 3.2 },
          // Unfolded at about avatar height (≈1.85em), sitting on the line like the other inline marks.
          flat: { rotate: 0, skewX: 0, scaleY: 1, scale: 1.85 / 5.12, y: 0 },
          open: {
            rotate: 0,
            skewX: 0,
            scaleY: 1,
            scale: reduce ? 1 / 3.2 : 1,
            y: reduce ? 0 : "-0.4em",
          },
        }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
      >
        <img src="/hero/sweden-map.svg" alt="" width={124} height={127} className="block h-auto w-full max-w-none" />
      </motion.span>
    </motion.span>
  );
}

/**
 * Scribble draws itself, gets rubbed out, then a clean circle draws in its place: messy → tidy, on a loop.
 * Pure CSS keyframes (see .scribble-* in global.css): one shared clock, no per-frame JS.
 */
// Overshoots the 42×42 box with a wide brush so no ink chips survive at the turns; clipped to the box so it never covers nearby words.
const ERASE_PATH = "M-6 -3 L48 3 L-6 9 L48 15 L-6 21 L48 27 L-6 33 L48 39 L-6 45";

function Scribble() {
  // Pause the loop while it's scrolled out of view, so it doesn't repaint for nothing.
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => el.classList.toggle("is-paused", !e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <svg ref={ref} viewBox="0 0 42 42" fill="none" aria-hidden="true" className="scribble block size-[1.75em] shrink-0">
      <defs>
        <clipPath id="scribble-box">
          <rect width="42" height="42" />
        </clipPath>
      </defs>
        <path
          className="scribble-ink"
          d="M23.975 3.17023C14.3941 3.17023 7.24404 12.4087 4.23571 20.1436C1.83059 26.3275 4.45655 34.383 10.7542 37.2582C17.4207 40.3018 24.9047 33.0513 31.322 32.2C33.1073 31.9631 34.3397 32.0316 34.6384 31.7869C42.3495 25.4687 33.2989 20.0416 35.8053 12.8643C36.3382 11.3384 38.1286 6.15032 35.068 7.32536C32.9691 8.13119 30.5427 9.22003 28.4352 7.87925C26.2815 6.50915 25.9796 1.19584 22.653 3.62936C18.5529 6.62879 17.0811 6.81651 12.4292 5.85414C8.74784 5.09256 2.46001 12.056 3.03712 15.2676C3.22278 16.3007 6.44141 17.0895 7.32149 17.7219C8.56404 18.6148 7.43904 20.8414 7.14992 21.9074C6.09531 25.796 8.74862 28.2812 10.1105 31.3852C10.707 32.7449 13.0796 30.5968 13.6226 31.002C14.3516 31.5461 14.4582 32.1199 15.04 32.9015C16.9299 35.4405 20.7195 36.1655 23.698 36.1863C24.3619 36.1909 25.9845 36.6539 26.5569 36.3096C27.5932 35.6862 28.0074 34.0871 28.619 33.0478C29.6965 31.2168 31.5192 29.1889 33.5358 28.274C34.3073 27.9239 35.3785 28.0439 36.1182 27.6925C42.1831 24.8105 37.3225 7.18165 33.8552 8.30663C32.9688 8.59424 32.5129 8.0431 31.822 7.60277C20.5976 0.448942 -3.60174 25.1015 5.90361 35.188C9.81684 39.3405 13.7796 34.1246 17.1512 32.8744C21.0287 31.4366 24.9067 34.5954 27.298 30.4831C29.3571 26.9422 33.0334 24.4889 35.1124 20.7453C35.7734 19.5552 38.8579 8.90736 36.8319 8.58358C34.1688 8.158 31.4094 9.00755 28.7958 8.50675"
          pathLength={1}
          stroke="#1E1E1E"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      {/* Eraser stroke painted in the page colour over the ink (no SVG mask: masks repaint glitchily). */}
      <path
        className="scribble-erase-trail"
        clipPath="url(#scribble-box)"
        d={ERASE_PATH}
        pathLength={1}
        stroke="var(--color-white)"
        strokeWidth={14}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* After the mess is wiped, a clean circle draws in its place. */}
      <path
        className="scribble-circle"
        d="M23 5.1 A16 16 0 1 1 21 5"
        pathLength={1}
        stroke="#1E1E1E"
        strokeWidth={2}
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}


type Item = { key: string; node: ReactNode };

// Line breaks follow the Figma frame from sm up; on phones the lines dissolve (display: contents)
// and the sentence wraps as one paragraph, so icons never end up stranded on their own line.
const lines: Item[][] = [
  [
    { key: "hey", node: <span className={light}>Hey, I am Ayman</span> },
    { key: "avatar", node: <Avatar /> },
    { key: "pd", node: <span className={muted}>a product designer</span> },
  ],
  [
    { key: "based", node: <span className={muted}>based in</span> },
    { key: "map", node: <SwedenMap /> },
    { key: "sweden", node: <span className={muted}>Sweden, who takes</span> },
  ],
  [
    { key: "ideas", node: <span className={muted}>ideas from messy</span> },
    { key: "scribble", node: <Scribble /> },
    { key: "briefs", node: <span className={muted}>briefs</span> },
  ],
  [{ key: "use", node: <span className={muted}>to products people actually use.</span> }],
];

export default function HeroIntro() {
  const reduce = useReducedMotion();
  let i = 0;
  return (
    <h1 className="font-display flex flex-wrap items-center justify-center gap-x-[0.3em] text-center text-[clamp(24px,3.6vw,38px)] leading-[1.75] font-normal tracking-[-0.02em] sm:flex-col sm:flex-nowrap">
      <span className="sr-only">
        Hey, I am Ayman, a product designer based in Sweden, who takes ideas from messy briefs to products people
        actually use.
      </span>
      {lines.map((line, li) => (
        <span key={li} aria-hidden="true" className="contents sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-x-[0.3em]">
          {line.map((item) => {
            const delay = i++ * 0.06;
            return (
              <motion.span
                key={item.key}
                className="inline-flex items-center whitespace-nowrap"
                initial={reduce ? false : { opacity: 0, y: 10, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)", transitionEnd: { filter: "none", transform: "none" } }}
                transition={{ delay, duration: 0.45, ease: "easeOut" }}
              >
                {item.node}
              </motion.span>
            );
          })}
        </span>
      ))}
    </h1>
  );
}
