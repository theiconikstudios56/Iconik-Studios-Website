import React from 'react';
import { m } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import convoFuzzyImage from '../assets/images/web/convo-fuzzy.webp';
import fuzzySetupImage from '../assets/images/web/fuzzy-setup.webp';
import { Img, T } from '../content';

export default function PropertyShowcase() {
  return (
    <section className="bg-ink text-tan py-20 md:py-32 min-h-[90vh] flex flex-col justify-center items-center relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 w-full flex flex-col items-center gap-16 relative z-10 text-center">
        
        {/* Heading */}
        <m.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-none"
        >
          <h2 className="text-5xl md:text-7xl lg:text-[4.2vw] font-display font-medium leading-[1.1] uppercase tracking-tight">
            <T k="home.intro.title" em="font-brush font-normal text-burnt-orange inline-block -rotate-3 leading-none md:text-[1.6em] md:my-[0.05em]" br="hidden md:block">{"SYSTEMS BUILT\nTO CAPTURE LEADS AND\n*convert,*\nNOT JUST LOOK GOOD."}</T>
          </h2>
        </m.div>

        {/* Bottom Area: CTA and Listings Info */}
        <div className="flex flex-col items-center gap-10">
          <m.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-24 h-24 rounded-full border border-tan/20 flex items-center justify-center hover:bg-burnt-orange hover:text-ink hover:border-burnt-orange transition-all duration-500 cursor-pointer"
          >
            <ArrowUpRight size={36} />
          </m.div>

        </div>
      </div>

      {/* Floating pictures (large screens): a matched pair, same square frame and size,
          mirrored, the left one high and the right one low, clear of the heading. */}
      <div className="absolute inset-0 z-0 pointer-events-none hidden lg:block">
        <m.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="absolute top-[14%] left-[6vw] w-[17vw] max-w-[340px] aspect-square rounded-[40px] overflow-hidden shadow-2xl border border-white/10"
        >
          <Img k="home.intro.image1" label="Intro picture, left (large screens)"
            loading="lazy"
            decoding="async"
            src={fuzzySetupImage}
            alt="Fuzzy at his desk, building a website"
            className="w-full h-full object-cover object-[50%_42%]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/20" />
        </m.div>

        <m.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="absolute bottom-[14%] right-[6vw] w-[17vw] max-w-[340px] aspect-square rounded-[40px] overflow-hidden shadow-2xl border border-white/10"
        >
          <Img k="home.intro.image2" label="Intro picture, right"
            loading="lazy"
            decoding="async"
            src={convoFuzzyImage}
            alt="Two Fuzzies at their desks, going over the numbers"
            className="w-full h-full object-cover object-[54%_50%]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/20" />
        </m.div>
      </div>
    </section>
  );
}
