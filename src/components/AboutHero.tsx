import { m, useMotionValue, useMotionValueEvent, useScroll } from 'motion/react';
import { useCallback, useEffect, useRef } from 'react';
import heroFuzzyImage from '../assets/images/web/about-hero-fuzzy.webp';
import { T, useImg } from '../content';

// The hero picture (Ricky, 2026-12-09): while the strip is skinny it is zoomed in on
// the fuzzy, crown down to his folded arms; as the strip grows to the full screen
// the picture zooms out until it fills the whole screen, edge to edge.
// Everything is worked out in pixels from the scroll and the screen size.

/** The part of the picture the skinny strip shows, as fractions of the picture: centred on the fuzzy, crown to midsection. */
const FOCUS = { cx: 0.5, top: 0.07, bottom: 0.64 };
/** Scroll (0–1 through the hero) at which the strip has reached the full screen. */
const GROWN = 0.8;

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => t * t * (3 - 2 * t);

/** Where the picture sits inside the strip: its drawn size and offset, and the strip's own size. */
function layout(p: number, vw: number, vh: number, nw: number, nh: number) {
  const t = Math.min(1, Math.max(0, p / GROWN));
  const w = lerp(0.2, 1, t) * vw;
  const h = lerp(0.6, 1, t) * vh;
  // Start: the focus fills the strip's height (and at least covers its width).
  const w0 = 0.2 * vw, h0 = 0.6 * vh;
  const z0 = Math.max(h0 / ((FOCUS.bottom - FOCUS.top) * nh), w0 / nw);
  // End: the picture fills the whole screen, edge to edge (cover).
  const z1 = Math.max(vw / nw, vh / nh);
  // Never smaller than the strip: the picture always fills it, with no black edges.
  const z = Math.max(lerp(z0, z1, ease(t)), w / nw, h / nh);
  const iw = nw * z, ih = nh * z;
  // The point of the picture at the strip's centre: the focus, easing to the picture's centre.
  const cx = lerp(FOCUS.cx, 0.5, ease(t)) * iw;
  const cy = lerp((FOCUS.top + FOCUS.bottom) / 2, 0.5, ease(t)) * ih;
  const place = (size: number, box: number, centre: number) =>
    size >= box ? Math.min(0, Math.max(box - size, box / 2 - centre)) : (box - size) / 2;
  return { w, h, iw, ih, x: place(iw, w, cx), y: place(ih, h, cy) };
}

export default function AboutHero() {
  const heroImage = useImg('about.hero.image', heroFuzzyImage, 'Fuzzy, the Iconik mascot, arms folded with a crown and a gold watch', 'Hero picture');
  const heroRef = useRef<HTMLElement>(null);
  const natural = useRef({ w: 1344, h: 756 });

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end end"]
  });

  const stripWidth = useMotionValue(0);
  const stripHeight = useMotionValue(0);
  const imgWidth = useMotionValue(0);
  const imgHeight = useMotionValue(0);
  const imgX = useMotionValue(0);
  const imgY = useMotionValue(0);
  const textScale = useMotionValue(1);

  const update = useCallback(() => {
    const p = scrollYProgress.get();
    const l = layout(p, document.documentElement.clientWidth, window.innerHeight, natural.current.w, natural.current.h);
    stripWidth.set(l.w); stripHeight.set(l.h);
    imgWidth.set(l.iw); imgHeight.set(l.ih); imgX.set(l.x); imgY.set(l.y);
    textScale.set(lerp(1, 1.1, Math.min(1, p / GROWN)));
  }, [scrollYProgress, stripWidth, stripHeight, imgWidth, imgHeight, imgX, imgY, textScale]);

  useMotionValueEvent(scrollYProgress, 'change', update);
  useEffect(() => {
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [update]);

  return (
    <section 
      id="hero" 
      ref={heroRef}
      className="h-[200vh] bg-black text-white relative"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">




        {/* Main Text Content - Positions IN FRONT of the expanding image */}
        <m.div 
          style={{ scale: textScale }}
          className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none"
        >
          <h1 className="text-[20vw] font-display font-black leading-none tracking-normal mix-blend-difference opacity-85"><T k="about.hero.about" label="Heading">{"ABOUT"}</T><span className="sr-only"> Iconik Studios</span></h1>
        </m.div>

        {/* The Expanding Image Container */}
        <m.div 
          style={{ 
            width: stripWidth,
            height: stripHeight,
          }}
          className="relative z-20 overflow-hidden shadow-2xl bg-black"
        >
          <m.img 
            style={{ width: imgWidth, height: imgHeight, x: imgX, y: imgY }}
            {...heroImage}
            onLoad={(e) => {
              const img = e.currentTarget;
              if (img.naturalWidth && img.naturalHeight) { natural.current = { w: img.naturalWidth, h: img.naturalHeight }; update(); }
            }}
            className="absolute left-0 top-0 max-w-none brightness-90 contrast-110"
            referrerPolicy="no-referrer"
          />
          {/* Overlay to keep it moody */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
        </m.div>

        {/* Subtle Vignette */}
        <div className="absolute inset-0 bg-radial-gradient-vignette pointer-events-none z-10" />
      </div>
    </section>
  );
}
