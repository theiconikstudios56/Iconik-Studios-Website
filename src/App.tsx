import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { trackPage } from './lib/rmdTracking';
import { metaPageView } from './lib/metaPixel';
import { Img, inEditor, reportRoute, T } from './content';
import { LazyMotion, m } from 'motion/react';
import { chatAvailable } from './lib/rmdChat';
import './lib/arrival'; // notes where the visit came from, for the contact form and the shop
import Navbar from './components/Navbar';
import ScrollToTop from './components/ScrollToTop';
import Hero from './components/Hero';
import PropertyShowcase from './components/PropertyShowcase';
import focusedFuzzyImage from './assets/images/web/focused-fuzzy.webp';
import { lazy, Suspense, useState, useEffect } from 'react';

import FinalCTA from './components/FinalCTA';


// Modular Sections

import Layout from './components/Layout';

import StackedServices from './components/StackedServices';
import { FAQ } from './components/PricingFAQ';
import TemplateShowcase from './components/shop/TemplateShowcase';
import GrowthLadder from './components/GrowthLadder';
import SuccessSection from './components/SuccessSection';
import FuzziesReveal from './components/FuzziesReveal';
import HomesContact from './components/HomesContact';
import { PAGE_SEO } from './seo';

// Every page but the homepage loads its own code when it's opened, so the
// first visit downloads only what the homepage needs.
const AboutPage = lazy(() => import('./pages/AboutPage'));
const WebDesign = lazy(() => import('./pages/WebDesign'));
const AIWorkflows = lazy(() => import('./pages/AIWorkflows'));
const Maintenance = lazy(() => import('./pages/Maintenance'));
const RemedyPage = lazy(() => import('./pages/RemedyPage'));
const PortfolioPage = lazy(() => import('./pages/PortfolioPage'));
const BlogPage = lazy(() => import('./pages/BlogPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const ProjectPage = lazy(() => import('./components/ProjectPage'));
const BlogArticlePage = lazy(() => import('./pages/BlogArticlePage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));
// The shop's pages (where campaign posts land) arrive already drawn, so their code can come separately too.
const TemplatesPage = lazy(() => import('./pages/TemplatesPage'));
const TemplatePage = lazy(() => import('./pages/TemplatePage'));
const ChatWidget = lazy(() => import('./components/chat/ChatWidget'));

/** The animation engine, in its own file: pages draw without it and start moving when it arrives. */
const motionFeatures = () => import('./lib/motionFeatures').then((r) => r.default);

// Pages where the chat bubble doesn't belong.
const NO_CHAT = /^\/intake(\/|$)/;

/** The chat bubble, loaded once the page has finished loading, so it never slows the first view. */
function ChatLauncher() {
  const { pathname } = useLocation();
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!chatAvailable) return;
    // After the page has loaded, then when the browser is idle: the chat never slows the first screen.
    let idle: number | undefined;
    let timer: number | undefined;
    const start = () => setReady(true);
    const whenIdle = () => {
      if (typeof window.requestIdleCallback === 'function') idle = window.requestIdleCallback(start, { timeout: 4000 });
      else timer = window.setTimeout(start, 2500);
    };
    if (document.readyState === 'complete') whenIdle();
    else window.addEventListener('load', whenIdle, { once: true });
    return () => {
      window.removeEventListener('load', whenIdle);
      if (idle !== undefined) window.cancelIdleCallback(idle);
      if (timer !== undefined) window.clearTimeout(timer);
    };
  }, []);
  if (!ready || inEditor || NO_CHAT.test(pathname)) return null;
  return (
    <Suspense fallback={null}>
      <ChatWidget />
    </Suspense>
  );
}

function Home() {


  return (
    <Layout
      page="home"
      title={PAGE_SEO.home.title}
      description={PAGE_SEO.home.description}
    >
      <div className="relative z-10 bg-ink">
        <Hero />
        <PropertyShowcase />
        <section className="px-6 lg:px-12 py-20 md:py-32 overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
              <m.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <div className="flex items-center gap-4 mb-8">
                  <span className="text-accent font-mono text-sm tracking-[0.3em]"><T k="home.services.eyebrow">{"SERVICES"}</T></span>
                  <div className="w-12 h-[1px] bg-accent/30" />
                </div>
                <h2 className="text-6xl md:text-[6.5vw] font-display text-tan uppercase tracking-tighter leading-[1.05] mb-12">
                  <T k="home.services.title" em="text-accent italic">{"Turn Visions\nInto *Visuals.*"}</T>
                </h2>
                <p className="max-w-2xl text-paper text-base leading-relaxed mb-12">
                  <T k="home.services.text">{"We design websites that look the part and turn visitors into inquiries. Then we set up the automations behind them: every new lead gets a reply straight away, follow-ups go out on their own, and every lead lands in one place. Less admin for you, and no inquiry left waiting."}</T>
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-2xl mt-8">
                  <div className="bg-accent text-ink py-5 px-6 rounded-none border border-accent/20 flex flex-col justify-between hover:scale-[1.02] hover:bg-tan transition-all duration-300">
                    <div>
                      <h3 className="font-display text-lg tracking-[0.1em] font-bold uppercase mb-2">
                        <T k="home.services.card1-title">{"Custom Web Design"}</T>
                      </h3>
                      <p className="text-ink text-xs leading-relaxed font-mono">
                        <T k="home.services.card1-text">{"Websites designed around your business and built to turn visitors into customers."}</T>
                      </p>
                    </div>
                  </div>
                  <div className="bg-accent text-ink py-5 px-6 rounded-none border border-accent/20 flex flex-col justify-between hover:scale-[1.02] hover:bg-tan transition-all duration-300">
                    <div>
                      <h3 className="font-display text-lg tracking-[0.1em] font-bold uppercase mb-2">
                        <T k="home.services.card2-title">{"Lead Automations"}</T>
                      </h3>
                      <p className="text-ink text-xs leading-relaxed font-mono">
                        <T k="home.services.card2-text">{"Instant lead replies, booking reminders and review requests, set up and run for you."}</T>
                      </p>
                    </div>
                  </div>
                </div>
              </m.div>

              <div className="relative aspect-[4/5] md:aspect-square lg:aspect-auto lg:h-[600px] rounded-[40px] overflow-hidden group">
                <m.div
                  initial={{ opacity: 0, scale: 1.05 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Img
                    k="home.services.image"
                    label="Services picture"
                    loading="lazy"
                    decoding="async"
                    src={focusedFuzzyImage}
                    alt="Web Design Service"
                    className="w-full h-full object-cover transition-all duration-1000"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-accent/20 mix-blend-overlay" />
                </m.div>

                {/* Decorative Elements */}
                <div className="absolute inset-0 border-[20px] border-ink/40 pointer-events-none" />
                <div className="absolute top-12 left-12 w-12 h-12 border-t-2 border-l-2 border-accent" />
                <div className="absolute bottom-12 right-12 w-12 h-12 border-b-2 border-r-2 border-accent" />


              </div>
            </div>
          </div>
        </section>
        <SuccessSection />
        <StackedServices />
        <TemplateShowcase />
        <GrowthLadder />
        <FuzziesReveal />
        <FAQ />
        <HomesContact />
      </div>
      <FinalCTA />
    </Layout>
  );
}

/** Sends each page view to RMD's visitor statistics (see lib/rmdTracking) and the Meta Pixel (lib/metaPixel). */
function RmdTracking() {
  const { pathname, search } = useLocation();
  useEffect(() => {
    // Inside RMD's website editor, nothing is counted as a visit.
    if (inEditor) return reportRoute(pathname);
    trackPage(pathname, search);
    metaPageView(pathname);
    // A new page is a new view; a changed query string on the same page isn't.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);
  return null;
}

/** Every page. The browser runs it in its router (App); the build draws each page at its address (entry-server.tsx). */
export function AppRoutes() {
  return (
    <LazyMotion features={motionFeatures} strict>
      <RmdTracking />
      <ScrollToTop />
      {/* While a page's code loads: the site's dark background, no flash of white. */}
      <Suspense fallback={<div className="min-h-screen bg-ink" />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services/web-design" element={<WebDesign />} />
        <Route path="/services/ai-automation" element={<AIWorkflows />} />
        <Route path="/services/maintenance" element={<Maintenance />} />
        <Route path="/remedy" element={<RemedyPage />} />
        <Route path="/portfolio" element={<PortfolioPage />} />
        <Route path="/templates" element={<TemplatesPage />} />
        <Route path="/templates/:slug" element={<TemplatePage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/homes" element={<Navigate to="/templates/ridge" replace />} />
        <Route path="/project/:id" element={<ProjectPage />} />
        <Route path="/blog/:slug" element={<BlogArticlePage />} />
        {/* The old proposal, contract and admin pages were retired: proposals and
            contracts now live in RMD. Old links land on the contact page. */}
        <Route path="/proposals/*" element={<Navigate to="/contact" replace />} />
        <Route path="/contract" element={<Navigate to="/contact" replace />} />
        <Route path="/admin/*" element={<Navigate to="/contact" replace />} />
        {/* Onboarding questions now come from RMD's questionnaire link; old links land on Contact. */}
        <Route path="/intake" element={<Navigate to="/contact" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      </Suspense>
      <ChatLauncher />
    </LazyMotion>
  );
}

export default function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}
