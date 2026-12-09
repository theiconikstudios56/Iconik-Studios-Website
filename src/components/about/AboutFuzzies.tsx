import React from 'react';
import { m } from 'motion/react';
import { Link } from 'react-router-dom';
import fuzziesTeamImg from '../../assets/images/web/fuzzies-office.webp';
import { Img, T } from '../../content';

export default function AboutFuzzies() {
  return (
    <section className="py-20 md:py-32 bg-tan text-ink border-b border-ink/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-center">
          {/* Content Block */}
          <div className="lg:col-span-6 lg:order-2 space-y-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-[1px] bg-burnt-orange" />
              <span className="font-mono text-xs text-burnt-orange uppercase tracking-[0.3em]"><T k="about.fuzzies.the-mascots">{"The Mascots"}</T></span>
            </div>
            
            <h2 className="text-5xl md:text-7xl font-display uppercase leading-none tracking-tighter"><T k="about.fuzzies.meet-the-fuzzies" em="text-burnt-orange italic" label="Heading">{"Meet the *Fuzzies*"}</T></h2>
            
            <div className="space-y-6 text-lg md:text-xl leading-relaxed opacity-90 font-sans">
              <p><T k="about.fuzzies.at-the-heart-of">{"At the heart of Iconik Studios are the Fuzzies — our brand mascots and the living face of every AI agent and automated workflow system we build and deploy for our clients. When you partner with us, the Fuzzies go to work for you — running in the background, capturing leads, automating processes, and scaling your business while you focus on what matters most."}</T></p>
              <p><T k="about.fuzzies.named-for-ricky-parents">{"They also carry something deeper. Fuzzy was Ricky's nickname growing up, and the Fuzzies are named with love in memory of his parents, the people who meant everything to him. Every Fuzzy carries a little piece of them. They represent more than technology. They represent heart, purpose, and the belief that what we build should leave a lasting difference in the world."}</T></p>
              <p className="border-t border-ink/10 pt-6 mt-6"><T k="about.fuzzies.we-operate-as-an">{"We're a small studio, not a factory. Quality over quantity isn't a tagline — it's the filter for everything we take on. We build with purpose. We design with intention. And we show up for every partner with one simple goal: to leave an Iconik mark, one business at a time."}</T></p>
            </div>
            
            {/* CTA Button Link */}
            <div className="pt-4">
              <Link to="/services/ai-automation" className="inline-block">
                <m.button
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-burnt-orange text-black font-display font-bold text-sm tracking-[0.2em] px-10 py-5 rounded-full hover:bg-ink hover:text-white transition-all duration-300 uppercase shadow-lg cursor-pointer"
                ><T k="about.fuzzies.explore-ai-automation" label="Link or button">{"Explore AI & Automation"}</T></m.button>
              </Link>
            </div>
          </div>
          
          {/* Image Block */}
          <div className="lg:col-span-6 lg:order-1 relative">
            <m.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-full aspect-square md:aspect-[4/5] overflow-hidden rounded-2xl bg-ink/5 border border-ink/10 relative group"
            >
              <Img k="about.fuzzies.image-fuzzies-office" label="Picture"
                loading="lazy"
                decoding="async"
                src={fuzziesTeamImg} 
                alt="The Iconik Fuzzies hanging out in the studio" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-burnt-orange/5 mix-blend-multiply pointer-events-none" />
            </m.div>
          </div>
        </div>
      </div>
    </section>
  );
}
