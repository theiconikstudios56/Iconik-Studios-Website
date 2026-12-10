import React, { useEffect } from 'react';
import { m } from 'motion/react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import {
  Users, Workflow, MessagesSquare, CalendarCheck, FileSignature, Receipt, Star, Search,
  Globe, Megaphone, BarChart3, Bot, ArrowRight, ShieldCheck,
} from 'lucide-react';
import HomesContact from '../components/HomesContact';
import FinalCTA from '../components/FinalCTA';
import remedyLogo from '../assets/images/web/remedy/logo.png';
import dashboardShot from '../assets/images/web/remedy/dashboard.webp';
import pipelineShot from '../assets/images/web/remedy/pipeline.webp';
import contactsShot from '../assets/images/web/remedy/contacts.webp';
import contactShot from '../assets/images/web/remedy/contact.webp';
import automationsShot from '../assets/images/web/remedy/automations.webp';
import calendarShot from '../assets/images/web/remedy/calendar.webp';
import reportingShot from '../assets/images/web/remedy/reporting.webp';
import socialShot from '../assets/images/web/remedy/social.webp';
import fuzzyPhone from '../assets/images/web/remedy/fuzzy-phone.webp';
import { Img, T } from '../content';
import { PAGE_SEO } from '../seo';

/** The Remedy script logo, coloured by the text colour around it (the PNG is a shape only). */
const RemedyLogo = ({ className = '', center = false }: { className?: string; center?: boolean }) => (
  <span
    role="img"
    aria-label="Remedy"
    className={`inline-block aspect-[900/339] bg-current ${className}`}
    style={{
      maskImage: `url(${remedyLogo})`,
      WebkitMaskImage: `url(${remedyLogo})`,
      maskSize: 'contain',
      WebkitMaskSize: 'contain',
      maskRepeat: 'no-repeat',
      WebkitMaskRepeat: 'no-repeat',
      maskPosition: center ? 'center' : 'left center',
      WebkitMaskPosition: center ? 'center' : 'left center',
    }}
  />
);

/** A screenshot in a simple app window frame. */
const Screen = ({ k, src, alt, eager = false }: { k: string; src: string; alt: string; eager?: boolean }) => (
  <div className="rounded-2xl md:rounded-3xl border border-white/15 bg-[#0a0a0a] p-1.5 md:p-2 shadow-[0_40px_100px_rgba(0,0,0,0.6)]">
    <Img
      k={k}
      label="Screenshot"
      src={src}
      alt={alt}
      width={1920}
      height={1200}
      loading={eager ? 'eager' : 'lazy'}
      className="w-full h-auto rounded-xl md:rounded-2xl"
    />
  </div>
);

const SHOWCASE = [
  {
    key: 'pipeline',
    src: pipelineShot,
    eyebrow: 'Pipeline',
    title: 'Every deal, *in plain sight.*',
    text: "Each sale you're working on is a card on the board, from the first inquiry to signed. Drag it to the next stage, mark it won or lost, and Remedy flags the ones that have gone quiet before they go cold.",
    alt: 'The Remedy pipeline board with deals in each stage',
  },
  {
    key: 'contacts',
    src: contactsShot,
    eyebrow: 'Contacts',
    title: 'Know who came in, *and from where.*',
    text: 'Every lead lands with where they found you: your website form, Google, a referral or an ad. Hot, warm or cold, who owns them and what they were tagged, all in one list you can search, filter and sort.',
    alt: 'The Remedy contacts list with sources and tags',
  },
  {
    key: 'contact',
    src: contactShot,
    eyebrow: 'One page per customer',
    title: 'The whole story, *on one page.*',
    text: 'Calls, notes, emails, texts, appointments, deals, proposals and the automations they are in, newest first. Anyone on your team can pick up where the last person left off.',
    alt: "A contact's page in Remedy with notes and call history",
  },
  {
    key: 'automations',
    src: automationsShot,
    eyebrow: 'Automations',
    title: 'Follow-up that *runs itself.*',
    text: 'An automation starts when something happens (a form comes in, a time is booked, a deal moves) and does the follow-up for you, step by step: emails, waits, tags, tasks and deal moves, until the person replies or books.',
    alt: 'The list of automations in Remedy with what starts each one',
  },
  {
    key: 'calendar',
    src: calendarShot,
    eyebrow: 'Calendar & booking',
    title: 'Let people *book themselves.*',
    text: 'Each service gets its own booking page. People pick a time from your open hours and it lands on your calendar, with reminders sent for you. It works alongside your Google Calendar.',
    alt: 'The Remedy calendar week view with booked appointments',
  },
  {
    key: 'reporting',
    src: reportingShot,
    eyebrow: 'Reports',
    title: 'See what is *actually working.*',
    text: 'Your pipeline, new leads and where they came from, won deals, how long deals take to close and why the lost ones were lost, for this month, last month or any dates you pick.',
    alt: 'Remedy reports showing the pipeline and how far deals got',
  },
  {
    key: 'social',
    src: socialShot,
    eyebrow: 'Marketing',
    title: 'Plan your posts *in the same place.*',
    text: 'Write and schedule posts for Instagram, Facebook and TikTok from a weekly plan with open slots, keep your photos and videos in one library, and see which campaigns and links bring people in.',
    alt: 'The Remedy social media planner showing the week ahead',
  },
];

const FEATURES = [
  { icon: Users, title: 'Contacts & clients', desc: 'Every lead and customer, with tags, owners, notes and the full history. Import your list in minutes.' },
  { icon: Workflow, title: 'Pipelines', desc: 'Drag deals through your stages, see their value, and get a nudge when one stalls.' },
  { icon: MessagesSquare, title: 'One inbox', desc: 'Emails, texts and website chats with your customers in one place, unread first. Replies land there on their own.' },
  { icon: CalendarCheck, title: 'Booking & calendar', desc: 'Booking pages for each service, your open hours, reminders, and Google Calendar kept in step.' },
  { icon: FileSignature, title: 'Proposals & contracts', desc: 'AI drafts the proposal from your call notes. Contracts fill themselves in and get signed on any phone.' },
  { icon: Receipt, title: 'Invoices', desc: 'Numbered invoices with a pay-by-card link, payments recorded, and overdue ones chased for you.' },
  { icon: Star, title: 'Reviews', desc: 'Ask every customer for a review. Happy ones go to Google; an unhappy one reaches you first.' },
  { icon: Search, title: 'Prospecting & calls', desc: 'Finds local businesses that need you, then puts them on a call list one at a time, with a reason to call.' },
  { icon: Globe, title: 'Your website', desc: 'Change the words and pictures on your website, plus forms, landing pages and a chat bubble that feed straight in.' },
  { icon: Megaphone, title: 'Social & campaigns', desc: 'Plan, write and schedule posts, and track which campaigns and links bring in leads.' },
  { icon: BarChart3, title: 'Reports', desc: 'Pipeline, leads and sources, emails, reviews, calls and team, for any period you pick.' },
  { icon: Bot, title: 'Fuzzy, your assistant', desc: 'Ask Fuzzy anything about your business or have it do the busywork. Anything that would go out waits for your OK.' },
];

const STEPS = [
  { n: '01', title: 'A lead comes in', desc: 'Someone fills in your website form, books a time, starts a chat or calls.' },
  { n: '02', title: 'Remedy files it', desc: 'They are saved as a contact, tagged with where they came from, and a deal opens on your pipeline.' },
  { n: '03', title: 'The follow-up runs', desc: 'An instant reply goes out, your team is told, and the follow-up keeps going until they reply or book.' },
];

const RemedyPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Remedy CRM',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    description: PAGE_SEO.remedy.description,
    creator: { '@type': 'Organization', name: 'Iconik Studios' },
  };

  return (
    <Layout page="remedy" title={PAGE_SEO.remedy.title} description={PAGE_SEO.remedy.description}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="bg-ink min-h-screen text-paper">
        {/* Hero */}
        <section className="relative px-6 lg:px-12 pt-32 md:pt-40 pb-20 overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <m.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="lg:col-span-7">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-[1px] bg-burnt-orange" />
                <span className="text-burnt-orange font-mono text-xs uppercase tracking-[0.4em]"><T k="remedy.eyebrow">{"The Engine / 04"}</T></span>
              </div>
              <RemedyLogo className="h-20 md:h-28 lg:h-32 text-burnt-orange mb-8" />
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-display text-tan uppercase leading-none mb-8 tracking-tighter"><T k="remedy.title" em="text-burnt-orange italic" label="Heading">{"The CRM Behind\n*Every Automation.*"}</T></h1>
              <p className="max-w-2xl text-paper text-xl leading-relaxed mb-10"><T k="remedy.intro">{"Remedy is the CRM we built at Iconik Studios. Your leads, deals, calendar, messages and follow-ups live in one place, and it's what every automation we set up for you runs through."}</T></p>
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                <a href="#what-it-does" className="inline-block text-center bg-burnt-orange text-white px-10 py-5 rounded-full font-display text-lg tracking-[0.2em] font-bold hover:scale-105 transition-all duration-500 uppercase"><T k="remedy.see-what-it-does" label="Button">{"See What It Does"}</T></a>
                <Link to="/services/ai-automation" className="inline-block text-center border border-white/30 text-white px-10 py-5 rounded-full font-display text-lg tracking-[0.2em] hover:bg-white hover:text-ink transition-all duration-500 uppercase"><T k="remedy.see-automations" label="Button">{"See Our Automations"}</T></Link>
              </div>
            </m.div>

            <m.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.15 }} className="lg:col-span-5">
              <Img
                k="remedy.hero.fuzzy"
                label="Fuzzy picture"
                src={fuzzyPhone}
                alt="Fuzzy, the gold Iconik bear, holding up a phone with the Remedy app open"
                width={1296}
                height={1110}
                loading="eager"
                className="w-full h-auto rounded-3xl border border-white/10"
              />
            </m.div>
            </div>

            <m.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.2 }} className="mt-20">
              <Screen k="remedy.hero.image" src={dashboardShot} alt="The Remedy dashboard: today's appointments, tasks, new leads and the pipeline" eager />
            </m.div>
          </div>
        </section>

        {/* What it is */}
        <section className="px-6 lg:px-12 py-20 md:py-32 bg-tan text-ink rounded-t-[32px]">
          <div className="max-w-5xl mx-auto text-center">
            <span className="font-mono text-xs uppercase tracking-[0.5em] block mb-6"><T k="remedy.why.eyebrow">{"Why we built it"}</T></span>
            <h2 className="text-5xl md:text-7xl font-display uppercase tracking-tighter leading-none mb-10"><T k="remedy.why.title" label="Heading">{"One Place.\nNothing Slips."}</T></h2>
            <p className="text-xl leading-relaxed max-w-3xl mx-auto"><T k="remedy.why.text">{"Most small businesses run on a mix of sticky notes, inboxes, a calendar app and memory, and that's where leads get lost. We wanted one system that keeps every lead, conversation and follow-up together, so we built it. We run Iconik Studios on it every day."}</T></p>
          </div>
        </section>

        {/* Showcase */}
        <section id="what-it-does" className="px-6 lg:px-12 py-20 md:py-32 bg-ink scroll-mt-24">
          <div className="max-w-7xl mx-auto space-y-28 md:space-y-40">
            {SHOWCASE.map((s, i) => (
              <m.div
                key={s.key}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.7 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
              >
                <div className={`lg:col-span-4 ${i % 2 ? 'lg:order-2' : ''}`}>
                  <span className="text-burnt-orange font-mono text-xs uppercase tracking-[0.4em] block mb-5"><T k={`remedy.show.${s.key}.eyebrow`}>{s.eyebrow}</T></span>
                  <h3 className="text-4xl md:text-5xl font-display uppercase tracking-tighter leading-none mb-6"><T k={`remedy.show.${s.key}.title`} em="text-burnt-orange italic" label="Heading">{s.title}</T></h3>
                  <p className="text-lg leading-relaxed text-paper"><T k={`remedy.show.${s.key}.text`}>{s.text}</T></p>
                </div>
                <div className={`lg:col-span-8 ${i % 2 ? 'lg:order-1' : ''}`}>
                  <Screen k={`remedy.show.${s.key}.image`} src={s.src} alt={s.alt} />
                </div>
              </m.div>
            ))}
          </div>
        </section>

        {/* Everything it does */}
        <section className="px-6 lg:px-12 py-20 md:py-32 bg-paper text-ink">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16 md:mb-24">
              <span className="font-mono text-xs uppercase tracking-[0.5em] block mb-6"><T k="remedy.features.eyebrow">{"Under the hood"}</T></span>
              <h2 className="text-5xl md:text-7xl font-display uppercase tracking-tighter leading-none"><T k="remedy.features.title" label="Heading">{"Everything In\nOne System."}</T></h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {FEATURES.map((f, i) => (
                <div key={f.title} className="p-8 border border-ink/10 rounded-3xl space-y-5 hover:bg-ink hover:text-tan transition-colors duration-500">
                  <div className="w-14 h-14 bg-ink text-tan rounded-2xl flex items-center justify-center">
                    <f.icon size={28} />
                  </div>
                  <h3 className="text-2xl font-display uppercase leading-tight"><T k={`remedy.features.${i + 1}.title`} label={`Feature ${i + 1}: heading`}>{f.title}</T></h3>
                  <p className="leading-relaxed"><T k={`remedy.features.${i + 1}.desc`} label={`Feature ${i + 1}: text`}>{f.desc}</T></p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it powers the automations */}
        <section className="px-6 lg:px-12 py-20 md:py-32 bg-ink">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-3xl mb-16">
              <span className="text-burnt-orange font-mono text-xs uppercase tracking-[0.4em] block mb-6"><T k="remedy.flow.eyebrow">{"How it works with your automations"}</T></span>
              <h2 className="text-5xl md:text-7xl font-display text-tan uppercase tracking-tighter leading-none mb-8"><T k="remedy.flow.title" em="text-burnt-orange italic" label="Heading">{"Your Automations\n*Run On Remedy.*"}</T></h2>
              <p className="text-xl leading-relaxed text-paper"><T k="remedy.flow.text">{"When we set up automations for your business, Remedy is where they live. Here's what happens the moment someone reaches out."}</T></p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {STEPS.map((s, i) => (
                <div key={s.n} className="p-8 md:p-10 rounded-3xl border border-white/15 bg-white/[0.03]">
                  <span className="font-mono text-burnt-orange text-sm tracking-[0.3em] block mb-6">{s.n}</span>
                  <h3 className="text-3xl font-display uppercase text-tan leading-tight mb-4"><T k={`remedy.flow.${i + 1}.title`} label={`Step ${i + 1}: heading`}>{s.title}</T></h3>
                  <p className="text-lg leading-relaxed text-paper"><T k={`remedy.flow.${i + 1}.desc`} label={`Step ${i + 1}: text`}>{s.desc}</T></p>
                </div>
              ))}
            </div>
            <div className="mt-12 flex items-start gap-4 max-w-3xl">
              <ShieldCheck className="text-burnt-orange shrink-0 mt-1" size={22} />
              <p className="text-paper leading-relaxed"><T k="remedy.flow.note">{"Your team only sees what their role allows, money stays with the owner and admins, and your data is backed up every day."}</T></p>
            </div>
          </div>
        </section>

        {/* Close */}
        <section className="py-32 md:py-44 text-center px-6 relative overflow-hidden bg-burnt-orange text-white">
          <m.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="max-w-4xl mx-auto">
            <RemedyLogo center className="h-16 md:h-20 text-white mb-10" />
            <h2 className="text-6xl md:text-8xl font-display uppercase tracking-tighter leading-[0.95] mb-10"><T k="remedy.close.title" em="italic" label="Heading">{"Want It Working\n*For You?*"}</T></h2>
            <p className="text-xl leading-relaxed max-w-2xl mx-auto mb-12"><T k="remedy.close.text">{"Remedy comes with the automations we set up for your business. Tell us how you handle leads today and we'll show you what it would look like."}</T></p>
            <Link to="/contact" className="inline-flex items-center gap-3 bg-white text-burnt-orange px-12 py-6 rounded-full font-display text-xl tracking-[0.2em] font-bold hover:bg-ink hover:text-tan transition-all duration-500 uppercase"><T k="remedy.close.button" label="Button">{"Talk To Us"}</T> <ArrowRight size={22} /></Link>
          </m.div>
        </section>

        <HomesContact />
      </div>
      <FinalCTA />
    </Layout>
  );
};

export default RemedyPage;
