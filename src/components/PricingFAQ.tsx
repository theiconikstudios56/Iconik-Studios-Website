import { m, AnimatePresence } from 'motion/react';
import { Check, Plus } from 'lucide-react';
import { useState } from 'react';
import { T, useText } from '../content';

export const Pricing = () => {
  const plans = [
    { name: 'Starter', price: '$2,500', items: ['Custom Web Design', 'Core SEO Setup', 'Mobile Responsive', 'Basic Lead Capture'] },
    { name: 'Growth', price: '$5,000', items: ['Advanced Web Design', 'Complete SEO Strategy', 'Automated Follow-Ups', 'CRM Setup', 'Copywriting'], featured: true },
  ];

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "Iconik Studios Services",
    "description": "Premium Web Design and AI Automation services.",
    "offers": {
      "@type": "AggregateOffer",
      "offerCount": "2",
      "lowPrice": "2500",
      "highPrice": "5000",
      "priceCurrency": "USD"
    }
  };

  return (
    <section id="pricing" className="py-20 md:py-32 px-6 lg:px-12 bg-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-4">
          <h2 className="text-7xl md:text-9xl text-paper"><T k="home.faq.pricing" label="Heading">{"Pricing"}</T></h2>
          <p className="max-w-xl mx-auto text-xl font-light text-paper opacity-100"><T k="home.faq.basics-to-high-performance">{"Basics to high-performance ecosystems."}</T></p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {plans.map((plan) => (
            <m.div 
              key={plan.name}
              whileHover={{ y: -10 }}
              className={`p-12 h-fit rounded-[40px] border border-white/10 space-y-12 ${plan.featured ? 'bg-white text-ink' : 'bg-white/5'}`}
            >
              <div className="space-y-4">
                <h3 className={`text-4xl font-display ${!plan.featured ? 'text-paper' : ''}`}>{plan.name}</h3>
                <div className="flex items-baseline gap-2">
                  <span className={`text-7xl font-display ${!plan.featured ? 'text-paper' : ''}`}>{plan.price}</span>
                  <span className={`text-sm opacity-100 ${!plan.featured ? 'text-paper' : ''}`}><T k="home.faq.project">{"/project"}</T></span>
                </div>
              </div>
              <div className="w-full h-px bg-current opacity-10" />
              <ul className="space-y-6">
                {plan.items.map(item => (
                  <li key={item} className={`flex items-center gap-4 text-sm font-semibold tracking-wide ${!plan.featured ? 'text-paper' : ''}`}>
                    <Check size={18} className="text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
              <button className={`w-full py-6 rounded-full font-display text-xl uppercase transition-all ${plan.featured ? 'bg-ink text-paper hover:bg-accent' : 'bg-paper text-ink hover:bg-accent'}`}><T k="home.faq.get-started" label="Button">{"Get Started"}</T></button>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const FAQ = () => {
  const [active, setActive] = useState<number | null>(0);
  const startQuestions = [
    { q: "Do you only work with med spas?", a: "Med spas are where we started and most of our work: Iconik Studios built 30+ websites for PatientNow's med spa clients, so we know how a spa books, follows up and rebooks. Our template shop also covers real estate, HVAC and plumbing, bakeries, auto detailing, roofing, web and marketing agencies, dental practices, electricians, landscaping, remodeling, pool service, pest control, and accounting and tax firms, and we build custom sites for any local service business. Tell us about yours and we'll say honestly whether we're a fit." },
    { q: "What makes your websites different from a template?", a: "Most templates are a blank starting point. Ours aren't: every Iconik template is a finished website for one trade, with its pages written and built to the same standard as our custom work. A custom build goes further, shaped around your business with follow-up built in through Remedy, our own CRM." },
    { q: "How long does a website or automation build take?", a: "Standard website builds typically take 4-6 weeks. Complex AI automation systems and custom agent integrations can take 6-8 weeks, depending on the scope of your operations." },
    { q: "Do you offer ongoing support?", a: "Yes. Our monthly care plans start at $69 and cover hosting, monitoring, daily backups, up to 3 edits a month made for you and a monthly check-in; the higher plans add more edits, a full monthly report and Google Business Profile upkeep. All month to month." },
    { q: "What happens on the discovery call?", a: "A 30-minute video call. We look at your current website and how leads reach you today, then tell you plainly what we'd change, what it costs and how long it takes. No slide deck and no pressure; if one of our templates is the better fit, we'll say so." },
  ];
  // The questions as published (the same keys as on the page), for Google's FAQ listing too.
  const questions = startQuestions.map((item, i) => ({
    q: useText(`home.faq.${i + 1}.q`, item.q, { label: `Question ${i + 1}` }),
    a: useText(`home.faq.${i + 1}.a`, item.a, { label: `Question ${i + 1}: answer` }),
  }));

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": questions.map(q => ({
      "@type": "Question",
      "name": q.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": q.a
      }
    }))
  };

  return (
    <section className="py-20 md:py-32 px-6 lg:px-12 bg-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }} />
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
        {/* Beside the questions on large screens it stays in view; on phones it sits above them. */}
        <div className="space-y-8 lg:sticky lg:top-32 lg:h-fit">
          <h2 className="text-7xl md:text-9xl text-paper"><T k="home.faq.faq" label="Heading">{"FAQ"}</T></h2>
          <p className="max-w-sm text-xl font-light text-paper opacity-100"><T k="home.faq.everything-you-need-to">{"Everything you need to know before we launch."}</T></p>
        </div>
        <div className="space-y-4">
          {questions.map((item, i) => (
            <div key={i} className="bg-white/5 rounded-3xl overflow-hidden">
              <button 
                onClick={() => setActive(active === i ? null : i)}
                className="w-full p-8 flex justify-between items-center text-left"
              >
                <div className="flex items-center gap-8 text-paper">
                  <span className="font-display opacity-80">0{i + 1}</span>
                  <span className="text-base md:text-lg font-mono uppercase"><T k={`home.faq.${i + 1}.q`} label={`Question ${i + 1}`}>{startQuestions[i].q}</T></span>
                </div>
                {/* A plus while closed; it turns into a cross when the answer is open. */}
                <m.div animate={{ rotate: active === i ? 45 : 0 }} className="text-paper">
                  <Plus size={24} />
                </m.div>
              </button>
              <AnimatePresence>
                {active === i && (
                  <m.div 
                    initial={{ height: 0 }}
                    animate={{ height: 'auto' }}
                    exit={{ height: 0 }}
                    className="px-8 pb-8"
                  >
                    <p className="text-lg opacity-100 font-light leading-relaxed text-paper"><T k={`home.faq.${i + 1}.a`} label={`Question ${i + 1}: answer`}>{startQuestions[i].a}</T></p>
                  </m.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
