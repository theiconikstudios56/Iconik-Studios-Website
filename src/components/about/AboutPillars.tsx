import { m } from 'motion/react';
import { Shield, Zap, Target, Palette } from 'lucide-react';
import { T } from '../../content';

const pillars = [
  {
    title: "Built With Intent",
    description: "No generic code and no shortcuts. Every custom build and every template we sell is made to the same standard, built to turn visitors into enquiries.",
    icon: Shield,
    color: "bg-white/50",
    textColor: "text-[#2D2D2D]"
  },
  {
    title: "High-End Web Design",
    description: "Websites designed around your business and made to stand out. We blend striking aesthetics with conversion science so your brand stands alone.",
    icon: Palette,
    color: "bg-white/50",
    textColor: "text-[#2D2D2D]"
  },
  {
    title: "AI & Automation",
    description: "Intelligent backend workflows and autonomous AI agents designed to capture, nurture, and convert opportunities while you sleep.",
    icon: Zap,
    color: "bg-white/50",
    textColor: "text-[#2D2D2D]"
  },
  {
    title: "Direct Partnership",
    description: "No bloated corporate layers or account managers. You work directly with the people designing and building your site.",
    icon: Target,
    color: "bg-white/50",
    textColor: "text-[#2D2D2D]"
  }
];

export default function AboutPillars() {
  return (
    <section className="py-20 md:py-32 bg-[#CFCFCF] text-[#2D2D2D]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-24">
          <span className="font-mono text-[10px] tracking-[0.5em] uppercase opacity-70 block mb-6"><T k="about.pillars.core-strength">{"Core Strength"}</T></span>
          <h2 className="text-5xl md:text-7xl font-display uppercase leading-[0.9] tracking-tighter max-w-2xl"><T k="about.pillars.the-pillars-of-our" label="Heading">{"The Pillars of\nOur Collective."}</T></h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {pillars.map((pillar, i) => (
            <m.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              // The stagger only for the fade-in; the hover lift reacts at once, short and smooth.
              whileInView={{ opacity: 1, scale: 1, transition: { delay: i * 0.1, duration: 0.5 } }}
              viewport={{ once: true }}
              whileHover={{ y: -10, transition: { duration: 0.18, ease: 'easeOut' } }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className={`${pillar.color} ${pillar.textColor} p-10 flex flex-col gap-12 md:gap-[67px] border border-ink/10 hover:shadow-[0_10px_30px_rgba(255,85,0,0.25)] rounded-xl transition-shadow duration-200 ease-out min-h-[400px]`}
            >
              <pillar.icon size={48} className="text-burnt-orange" />
              {/* Side by side (md and up) the words start at the same height on every card, so the titles and paragraphs line up; a phone keeps them at the foot of the card. */}
              <div className="mt-auto md:mt-0">
                <h3 className="text-2xl font-display uppercase mb-4"><T k={`about.pillars.${i + 1}.title`} label={`Pillar ${i + 1}: heading`}>{pillar.title}</T></h3>
                <p className="opacity-80 leading-relaxed font-light italic"><T k={`about.pillars.${i + 1}.description`} label={`Pillar ${i + 1}: text`}>{pillar.description}</T></p>
              </div>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
}
