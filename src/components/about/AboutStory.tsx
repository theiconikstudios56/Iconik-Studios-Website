import { m } from 'motion/react';
import { useRef } from 'react';
import founderImg from '../../assets/images/web/ricky-portrait.webp';
import { Img, T } from '../../content';

export default function AboutStory() {
  const container = useRef(null);
  
  return (
    <section ref={container} className="py-20 md:py-40 bg-ink text-paper overflow-hidden border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
            <m.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-[1px] bg-burnt-orange" />
                <span className="font-mono text-xs text-burnt-orange uppercase tracking-[0.3em]"><T k="about.story.story">{"Story"}</T></span>
              </div>
              <h2 className="text-5xl md:text-7xl font-display uppercase leading-none tracking-tighter"><T k="about.story.humble-beginnings" em="text-burnt-orange italic" label="Subheading">{"Humble *Beginnings*"}</T></h2>
              <div className="space-y-6 text-lg md:text-xl leading-relaxed opacity-90 font-sans">
                <p><T k="about.story.internet-loud-v2">{"The internet is loud. Everyone looks the same, sounds the same, and builds the same. We're just not built like that."}</T></p>
                <p><T k="about.story.im-ricky-v2">{"I'm Ricky, born and raised in Phoenix, Arizona. I went through a coding bootcamp, earned my certificate in full-stack JavaScript web development on the MEAN stack, and I've been building ever since. In 2019 I started Iconik Studios on one simple belief: careful, intentional work beats generic output, every single time."}</T></p>
                <p><T k="about.story.40-websites">{"Since then I've built 40+ websites for home service businesses, marketing agencies, and PatientNow's med spa clients. Every one taught me something about what makes a person stop scrolling, trust a business, and hit book. That's the stuff I obsess over, so you don't have to."}</T></p>
                <p><T k="about.story.today-i-build">{"Today I build websites and the systems behind them: the instant reply when someone fills out your form, the reminder before their appointment, the review request after the visit. The quiet stuff that keeps your calendar full while you're busy doing the actual work."}</T></p>
                <p><T k="about.story.vibe-fuzzies">{"We keep the vibe easy and the work sharp. When you work with Iconik, you're working with me and my Fuzzies, the AI assistants that help me move fast. They do the heavy lifting. I make the calls."}</T></p>
                <p className="text-burnt-orange font-bold uppercase tracking-wider"><T k="about.story.no-missed-leads-no">{"No missed leads. No wasted traffic. Just results."}</T></p>
                <div className="font-script text-[3.25rem] md:text-[4rem] leading-none text-paper -rotate-3 origin-left pt-2" aria-label="Signed, Ricky Gray"><T k="about.story.signature" label="Signature">{"Ricky Gray"}</T></div>
              </div>
            </m.div>
            <m.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="flex items-center justify-center"
            >
               <div className="w-full aspect-[4/5] bg-white/5 relative group overflow-hidden rounded-2xl">
                  <Img k="about.story.image-ricky-portrait" label="Picture"
                    loading="lazy"
                    decoding="async"
                    src={founderImg} 
                    alt="Ricky, founder of Iconik Studios" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 opacity-90"
                  />
                  <div className="absolute inset-0 bg-burnt-orange/20 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  
                  {/* Decorative corner */}
                  <div className="absolute top-8 right-8 w-16 h-16 border-t border-r border-burnt-orange/50" />
                  <div className="absolute bottom-8 left-8 w-16 h-16 border-b border-l border-burnt-orange/50" />
               </div>
            </m.div>
          </div>
        </div>
      </div>
    </section>
  );
}
