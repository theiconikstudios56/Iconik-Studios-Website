import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { m, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { T } from '../../content';
import { industries, money, pictureOf, shop, type ShopTemplate } from '../../lib/shop';

/**
 * The homepage's window onto the template shop (RMD-crm BUILD_PLAN 11.10): two
 * rows of real template home pages that slide past in opposite directions as
 * the visitor scrolls, then the industries and a way into /templates.
 * Nothing shows until Sites serves its catalogue.
 */
export default function TemplateShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: shop ? sectionRef : undefined, offset: ['start end', 'end start'] });
  const forward = useTransform(scrollYProgress, [0, 1], still ? ['-12%', '-12%'] : ['-2%', '-28%']);
  const back = useTransform(scrollYProgress, [0, 1], still ? ['-20%', '-20%'] : ['-34%', '-8%']);

  if (!shop) return null;
  const templates = shop.templates;
  const lowest = Math.min(...templates.map((t) => t.price));
  // Each row repeats the set so it's always wider than the screen, the second starting part-way through.
  const half = Math.ceil(templates.length / 2);
  const rowA = [...templates, ...templates];
  const rowB = [...templates.slice(half), ...templates.slice(0, half), ...templates.slice(half), ...templates.slice(0, half)];

  return (
    <section ref={sectionRef} aria-labelledby="home-templates-title" className="relative overflow-hidden bg-ink pt-20 text-paper md:pt-32">
      {/* A low bronze glow behind the rows, so the screenshots sit in light rather than on flat black. */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-1/2 h-[60%] -translate-y-1/3 bg-[radial-gradient(ellipse_at_center,rgba(205,127,50,0.16),transparent_65%)]" />

      <div className="relative px-6 lg:px-12">
        <div className="mx-auto mb-16 grid max-w-7xl grid-cols-1 items-end gap-10 md:mb-24 lg:grid-cols-12 lg:gap-16">
          <m.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7"
          >
            <div className="mb-8 flex items-center gap-4">
              <span className="font-mono text-sm tracking-[0.3em] text-accent"><T k="home.templates.eyebrow">{"TEMPLATES / READY NOW"}</T></span>
              <div className="h-[1px] w-12 bg-accent/30" />
            </div>
            <h2 id="home-templates-title" className="font-display text-[3.25rem] uppercase leading-[1.05] tracking-tighter text-tan sm:text-6xl md:text-[6vw] lg:text-[5.5vw]">
              <T k="home.templates.title" em="text-accent italic" label="Heading">{"Launch Faster.\n*Start Ready‑Made.*"}</T>
            </h2>
          </m.div>
          <m.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="lg:col-span-5"
          >
            <p className="mb-8 text-base leading-relaxed text-paper md:text-lg">
              <T k="home.templates.text">{"Not ready for a custom build? Start with a website our studio has already designed for your industry. Every page comes written, you change anything with a click, and it goes live on your own domain with hosting included."}</T>
            </p>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/60 md:tracking-[0.3em]">
              {money(lowest)} once <span className="text-accent">/</span> first month free, then {money(shop.plans.monthly)} a month
            </p>
          </m.div>
        </div>
      </div>

      {/* The two rows, tilted slightly and faded out at the edges. */}
      <div className="relative -rotate-2 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <ShowcaseRow templates={rowA} x={forward} />
        <ShowcaseRow templates={rowB} x={back} className="mt-5 md:mt-8" />
      </div>

      <div className="relative mt-16 px-6 md:mt-32 lg:px-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 border-y border-white/10 py-14 lg:grid-cols-12 lg:gap-16 lg:py-24">
          <div className="flex flex-col items-start justify-center gap-6 lg:col-span-4">
            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-accent">Find your industry</span>
            <div className="font-display text-[2.75rem] uppercase leading-[1.05] tracking-tight text-tan md:text-[4rem]">
              {templates.length} templates.
              <br />
              <span className="italic text-accent">{industries.length} industries.</span>
            </div>
            <Link
              to="/templates"
              className="group mt-2 inline-flex shrink-0 items-center justify-center gap-4 rounded-full bg-paper px-10 py-5 font-display text-lg uppercase tracking-wide text-ink transition-all hover:bg-accent hover:text-white"
            >
              Browse all {templates.length} templates
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <nav aria-label="Templates by industry" className="grid grid-cols-1 gap-x-12 gap-y-10 sm:grid-cols-2 lg:col-span-8">
            {industryColumns().map((column, c) => (
              <div key={c} className="flex flex-col gap-10">
                {column.map((group) => (
                  <div key={group.title}>
                    <div className="mb-3 text-[11px] font-bold uppercase tracking-[0.25em] text-accent">{group.title}</div>
                    <ul className="grid grid-cols-2 gap-x-6 border-t border-white/10 sm:grid-cols-1 sm:gap-x-0">
                      {group.items.map((i) => (
                        <li key={i.slug}>
                          <Link
                            to={`/templates?industry=${i.slug}`}
                            className="group flex items-center justify-between gap-2 border-b border-white/10 py-3 sm:gap-4 sm:py-3.5 transition-colors hover:border-accent/60"
                          >
                            <span className="text-[11px] font-bold uppercase leading-snug tracking-[0.2em] text-paper transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent md:text-xs md:tracking-[0.25em]">{i.label}</span>
                            <span className="flex items-center gap-3">
                              <span className="text-[11px] font-bold tracking-[0.2em] text-accent">{String(i.count).padStart(2, '0')}</span>
                              <ArrowUpRight size={16} className="-translate-x-1 text-accent opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}

/** The industries sorted into groups: home services fill the first column, the rest stack in the second. Anything new lands in "More". */
const GROUPS: { title: string; slugs: string[] }[] = [
  { title: 'Home Services', slugs: ['hvac-plumbing', 'roofing', 'electrician', 'landscaping', 'remodeling', 'pool-service', 'pest-control'] },
  { title: 'Health & Beauty', slugs: ['med-spa', 'dental'] },
  { title: 'Professional Services', slugs: ['real-estate', 'agency', 'accounting-tax'] },
  { title: 'Food & Auto', slugs: ['bakery', 'auto-detailing'] },
];
function industryColumns() {
  const groups = GROUPS.map((g) => ({ title: g.title, items: g.slugs.map((s) => industries.find((i) => i.slug === s)).filter((i): i is (typeof industries)[number] => !!i) }));
  const known = new Set(GROUPS.flatMap((g) => g.slugs));
  const more = industries.filter((i) => !known.has(i.slug));
  if (more.length) groups.push({ title: 'More', items: more });
  const filled = groups.filter((g) => g.items.length);
  return [filled.slice(0, 1), filled.slice(1)];
}

function ShowcaseRow({ templates, x, className = '' }: { templates: ShopTemplate[]; x: MotionValue<string>; className?: string }) {
  return (
    <m.ul style={{ x }} className={`flex w-max gap-5 md:gap-8 ${className}`}>
      {templates.map((t, i) => (
        // The repeated half is for looks only: one link per template for keyboards and screen readers.
        <li key={`${t.key}-${i}`} aria-hidden={i >= templates.length / 2 || undefined}>
          <ShowcaseCard template={t} hidden={i >= templates.length / 2} />
        </li>
      ))}
    </m.ul>
  );
}

function ShowcaseCard({ template, hidden }: { template: ShopTemplate; hidden: boolean }) {
  return (
    <Link
      to={`/templates/${template.slug}`}
      tabIndex={hidden ? -1 : undefined}
      aria-label={`${template.name}, a ${template.industry.toLowerCase()} template`}
      className="group relative block w-[18rem] overflow-hidden rounded-xl border border-white/10 bg-[#111] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)] transition-all duration-500 hover:-translate-y-1.5 hover:border-accent/60 md:w-[28rem] md:rounded-2xl"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={pictureOf(template.slug, 'hero')}
          alt=""
          loading="lazy"
          decoding="async"
          className="size-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 flex items-end justify-between gap-4 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent p-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100 md:p-6">
          <div>
            <p className="mb-1 font-mono text-[9px] uppercase tracking-[0.35em] text-accent md:text-[10px]">{template.industry}</p>
            <p className="font-display text-2xl uppercase leading-none md:text-4xl">{template.name}</p>
          </div>
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-paper text-ink md:size-12">
            <ArrowUpRight size={18} />
          </span>
        </div>
      </div>
    </Link>
  );
}
