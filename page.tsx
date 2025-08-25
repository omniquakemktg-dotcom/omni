"use client";
import React, { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { motion } from "framer-motion";
import {
  Check,
  Search,
  Target,
  Sparkles,
  Megaphone,
  LineChart,
  Settings,
  Zap,
  BarChart3,
  Twitter,
  Linkedin,
  Github,
} from "lucide-react";

const capabilities = [
  { icon: Search, title: "Technical SEO", text: "Crawlability, IA, schema, Core Web Vitals, log‑file analysis—grounded in robust audits." },
  { icon: Target, title: "Performance PPC", text: "Full‑funnel programs across Google, Meta, LinkedIn, YouTube, and programmatic." },
  { icon: Sparkles, title: "Conversion Content + CRO", text: "Content engineered to convert, A/B testing, UX optimizations, landing systems." },
  { icon: Megaphone, title: "Data‑Led Social", text: "Audience modeling, creative iteration, and lifecycle sequencing for impact." },
  { icon: LineChart, title: "Advanced Analytics & Attribution", text: "Server‑side tracking, MMM, incrementality, and KPI alignment across orgs." },
  { icon: Settings, title: "Automation & RevOps", text: "Dashboards, pipelines, and feedback loops that scale with enterprise speed." },
];

const engagements = [
  { name: "Diagnostic Sprint", price: "4–6 weeks", cta: "Run the Sprint", popular: true, features: ["Full analytics & channel audit","Prioritized roadmap tied to KPIs","Quick‑win experiments","Executive readout & plan"] },
  { name: "Growth Retainer", price: "Quarterly", cta: "Request Proposal", popular: false, features: ["SEO + PPC + Content + Social","Weekly performance engineering","CRO and creative iteration","Proactive forecasting & pacing"] },
  { name: "Enterprise Program", price: "Custom", cta: "Talk to Leadership", popular: false, features: ["Security reviews, SSO, SLA","Stakeholder enablement","Advanced attribution & MMM","Global rollout & localization"] },
];

const caseStudies = [
  {
    title: "B2B SaaS | Pipeline Acceleration",
    kpis: ["+230% Qualified Leads", "-28% CAC", "+3.5x ROAS"],
    bullets: ["Launched integrated SEO + PPC demand engine","Unified attribution across GA4 + HubSpot","Optimized funnel to shorten sales cycles"],
  },
  {
    title: "E‑Commerce | Revenue Growth",
    kpis: ["+185% Revenue", "+22% AOV", "+2.8x Blended ROAS"],
    bullets: ["Scaled Meta + Google Ads campaigns","Built CRO testing framework for checkout","Introduced lifecycle retention email flows"],
  },
  {
    title: "Fintech | Lead Generation",
    kpis: ["+310% Marketing Qualified Leads", "-35% CPL", "+64% Organic Traffic"],
    bullets: ["SEO overhaul with technical + content strategy","Scaled LinkedIn ABM campaigns","Implemented advanced lead scoring model"],
  },
];

const BRAND = {
  orange: "#FF6900",
  navy: "#002953",
  white: "#FFFFFF",
  gray: "#A6A6A6",
  calendly: "https://calendly.com/socialquake-7xv/growth-consultation",
  logoSrc: "/OmniQuake Logo.png", // placed in public/
};

export default function Page() {
  const nextRef = useRef<HTMLInputElement | null>(null);
  const [thanks, setThanks] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      if (nextRef.current) nextRef.current.value = window.location.href + "#thanks";
      if (window.location.hash === "#thanks") setThanks(true);
    }
  }, []);

  // Dev smoke tests
  useEffect(() => {
    try {
      const HEX = /^#([0-9A-F]{3}){1,2}$/i;
      console.assert(typeof Github === "function", "[Test] Github icon imported");
      console.assert([BRAND.orange, BRAND.navy, BRAND.white, BRAND.gray].every((h) => HEX.test(h)), "[Test] Brand HEX colors valid");
      console.assert(BRAND.calendly.includes("calendly.com"), "[Test] Calendly URL configured");
      const capTitles = new Set(capabilities.map((c) => c.title));
      console.assert(capTitles.size === capabilities.length, "[Test] Capabilities titles unique");
    } catch {}
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Navbar */}
      <header className="sticky top-0 z-40 backdrop-blur bg-white/95 border-b border-slate-200">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-6">
          <a href="#home" className="flex items-center gap-3">
            <img src={BRAND.logoSrc} alt="OmniQuake Marketing" className="h-8 w-auto" />
            <span className="text-lg font-semibold tracking-tight" style={{ color: BRAND.navy }}>OmniQuake Marketing</span>
          </a>
          <div className="hidden items-center gap-6 md:flex">
            <a href="#capabilities" className="text-sm hover:opacity-80" style={{ color: BRAND.navy }}>Capabilities</a>
            <a href="#solutions" className="text-sm hover:opacity-80" style={{ color: BRAND.navy }}>Solutions</a>
            <a href="#work" className="text-sm hover:opacity-80" style={{ color: BRAND.navy }}>Case Studies</a>
            <a href="#engagements" className="text-sm hover:opacity-80" style={{ color: BRAND.navy }}>Engagements</a>
            <a href="#faq" className="text-sm hover:opacity-80" style={{ color: BRAND.navy }}>FAQ</a>
            <a href="#contact" className="text-sm hover:opacity-80" style={{ color: BRAND.navy }}>Contact</a>
          </div>
          <div className="hidden md:block">
            <Button className="rounded-2xl px-5" asChild>
              <a href={BRAND.calendly} target="_blank" rel="noreferrer">Book a Growth Call</a>
            </Button>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section id="home" className="relative overflow-hidden bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 md:px-6 md:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <Badge className="mb-5 rounded-full px-3 py-1" variant="secondary" style={{ color: BRAND.navy, borderColor: BRAND.gray }}>Premier Digital Growth Agency</Badge>
            <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-4xl font-bold tracking-tight md:text-6xl" style={{ color: BRAND.navy }}>Engineered growth for market leaders</motion.h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed md:text-lg" style={{ color: BRAND.gray }}>
              We are strategic specialists trusted by brands that demand precision, speed, and results at scale. In a landscape defined by noise and constant change, we deliver clarity, control, and performance.
            </p>
            <div className="mt-8 flex items-center justify-center gap-3">
              <Button className="rounded-2xl px-6" asChild>
                <a href={BRAND.calendly} target="_blank" rel="noreferrer">Book a Growth Call</a>
              </Button>
              <Button variant="secondary" className="rounded-2xl px-6" asChild>
                <a href="#capabilities">See Capabilities</a>
              </Button>
            </div>
            <p className="mt-4 text-xs" style={{ color: BRAND.gray }}>Measured by outcomes—not activity.</p>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section id="capabilities" className="mx-auto max-w-7xl px-4 py-20 md:px-6 bg-white">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl" style={{ color: BRAND.navy }}>Clarity, control, performance</h2>
          <p className="mt-3" style={{ color: BRAND.gray }}>We don’t guess—we architect. Unified systems that drive sustained growth.</p>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((c) => (
            <Card key={c.title} className="rounded-2xl border border-slate-200 shadow-sm transition hover:shadow-md bg-white">
              <CardHeader className="flex flex-row items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-xl bg-slate-100">
                  <c.icon className="size-5" style={{ color: BRAND.navy }} />
                </div>
                <CardTitle className="text-lg" style={{ color: BRAND.navy }}>{c.title}</CardTitle>
              </CardHeader>
              <CardContent className="pt-0 text-sm" style={{ color: BRAND.gray }}>{c.text}</CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Solutions */}
      <section id="solutions" className="mx-auto max-w-7xl px-4 py-20 bg-white">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl" style={{ color: BRAND.navy }}>Solutions</h2>
          <p className="mt-3" style={{ color: BRAND.gray }}>Integrated growth systems designed for velocity and scale.</p>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          <Card className="rounded-2xl border border-slate-200 bg-white">
            <CardHeader><CardTitle style={{ color: BRAND.navy }}>SEO Growth Engines</CardTitle></CardHeader>
            <CardContent className="text-sm" style={{ color: BRAND.gray }}>From site audits to international rollouts, our SEO systems drive compounding organic traffic.</CardContent>
          </Card>
          <Card className="rounded-2xl border border-slate-200 bg-white">
            <CardHeader><CardTitle style={{ color: BRAND.navy }}>Performance Media</CardTitle></CardHeader>
            <CardContent className="text-sm" style={{ color: BRAND.gray }}>PPC campaigns engineered to hit CAC, LTV, and ROAS targets across all platforms.</CardContent>
          </Card>
          <Card className="rounded-2xl border border-slate-200 bg-white">
            <CardHeader><CardTitle style={{ color: BRAND.navy }}>CRO + Analytics</CardTitle></CardHeader>
            <CardContent className="text-sm" style={{ color: BRAND.gray }}>Experimentation frameworks and advanced attribution ensure every dollar is maximized.</CardContent>
          </Card>
        </div>
      </section>

      {/* Case Studies */}
      <section id="work" className="mx-auto max-w-7xl px-4 py-20 bg-white">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl" style={{ color: BRAND.navy }}>Case Studies</h2>
          <p className="mt-3" style={{ color: BRAND.gray }}>Proof of impact across industries: growth, lead generation, and revenue scale.</p>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {caseStudies.map((cs) => (
            <Card key={cs.title} className="rounded-2xl border border-slate-200 bg-white">
              <CardHeader><CardTitle className="text-base" style={{ color: BRAND.navy }}>{cs.title}</CardTitle></CardHeader>
              <CardContent>
                <div className="mb-3 flex flex-wrap gap-2">
                  {cs.kpis.map((k) => (<Badge key={k} className="rounded-full" variant="secondary" style={{ color: BRAND.navy, borderColor: BRAND.gray }}>{k}</Badge>))}
                </div>
                <ul className="space-y-2 text-sm">
                  {cs.bullets.map((b) => (<li key={b} className="flex items-start gap-2"><BarChart3 className="mt-0.5 size-4" style={{ color: BRAND.orange }} /><span style={{ color: BRAND.gray }}>{b}</span></li>))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Engagements */}
      <section id="engagements" className="mx-auto max-w-7xl px-4 py-20 bg-white">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl" style={{ color: BRAND.navy }}>Engagements</h2>
          <p className="mt-3" style={{ color: BRAND.gray }}>Choose the model that aligns with your objectives.</p>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {engagements.map((plan) => (
            <Card key={plan.name} className={`rounded-2xl border border-slate-200 bg-white ${plan.popular ? "ring-2" : ""}`} style={{ ["--tw-ring-color" as any]: BRAND.orange }}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl" style={{ color: BRAND.navy }}>{plan.name}</CardTitle>
                  {plan.popular && <Badge className="rounded-full" style={{ backgroundColor: BRAND.orange, color: BRAND.white }}>Popular</Badge>}
                </div>
                <div className="mt-2 text-3xl font-bold" style={{ color: BRAND.navy }}>{plan.price}</div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  {plan.features.map((f) => (<li key={f} className="flex items-start gap-2"><Check className="mt-0.5 size-4" style={{ color: BRAND.orange }} /><span style={{ color: BRAND.gray }}>{f}</span></li>))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full rounded-2xl" asChild>
                  <a href={BRAND.calendly} target="_blank" rel="noreferrer">{plan.cta}</a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-7xl px-4 py-20 bg-white">
        <h2 className="text-3xl font-semibold tracking-tight md:text-4xl text-center" style={{ color: BRAND.navy }}>FAQ</h2>
        <Accordion>
          <AccordionItem value="item-1">
            <AccordionTrigger>How do you measure success?</AccordionTrigger>
            <AccordionContent>We tie performance to business KPIs: revenue growth, lead velocity, CAC/LTV, and ROI dashboards.</AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>What does onboarding look like?</AccordionTrigger>
            <AccordionContent>A 2‑week diagnostic aligns data, defines KPIs, and launches quick wins before building long‑term roadmaps.</AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3">
            <AccordionTrigger>Do you work with in‑house teams?</AccordionTrigger>
            <AccordionContent>Yes—our specialists integrate seamlessly as an extension of your marketing and RevOps teams.</AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-7xl px-4 py-20 bg-white">
        <div className="mx-auto max-w-3xl text-center mb-10">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl" style={{ color: BRAND.navy }}>Contact</h2>
          <p className="mt-3" style={{ color: BRAND.gray }}>Let’s architect your next growth system.</p>
        </div>

        {thanks && (
          <div className="mx-auto mb-6 max-w-3xl rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-green-800">
            Thanks! Your message was sent. We’ll reach out shortly.
          </div>
        )}

        <Card className="rounded-2xl border border-slate-200 bg-white">
          <CardHeader><CardTitle style={{ color: BRAND.navy }}>Get in Touch</CardTitle></CardHeader>
          <CardContent>
            <form action="https://formsubmit.co/omniquakemktg@gmail.com" method="POST" className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <input type="hidden" name="_subject" value="New lead from OmniQuake Marketing" />
              <input type="hidden" name="_template" value="table" />
              <input type="hidden" name="_captcha" value="true" />
              <input ref={nextRef} type="hidden" name="_next" value="/" />
              <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />
              <div className="md:col-span-1">
                <label className="mb-1 block text-sm" style={{ color: BRAND.navy }}>Name</label>
                <Input name="name" placeholder="Ada Lovelace" required />
              </div>
              <div className="md:col-span-1">
                <label className="mb-1 block text-sm" style={{ color: BRAND.navy }}>Email</label>
                <Input name="email" type="email" placeholder="you@company.com" required />
              </div>
              <div className="md:col-span-1">
                <label className="mb-1 block text-sm" style={{ color: BRAND.navy }}>Company</label>
                <Input name="company" placeholder="OmniQuake Partner Co." />
              </div>
              <div className="md:col-span-1">
                <label className="mb-1 block text-sm" style={{ color: BRAND.navy }}>Website</label>
                <Input name="website" type="url" placeholder="https://" />
              </div>
              <div className="md:col-span-2">
                <label className="mb-1 block text-sm" style={{ color: BRAND.navy }}>Goals</label>
                <Textarea name="goals" placeholder="Tell us where you want to win" className="min-h-28" required />
              </div>
              <div className="md:col-span-2 flex flex-col gap-3 md:flex-row">
                <Button type="submit" className="w-full rounded-2xl md:w-1/2">
                  Send message
                </Button>
                <Button className="w-full rounded-2l md:w-1/2" variant="secondary" asChild>
                  <a href={BRAND.calendly} target="_blank" rel="noreferrer">Book a Growth Call</a>
                </Button>
              </div>
            </form>
            <p className="mt-3 text-center text-xs" style={{ color: BRAND.gray }}>We move fast, execute precisely, and adapt at enterprise speed.</p>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-10 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 md:flex-row md:px-6">
          <div className="flex items-center gap-2">
            <img src={BRAND.logoSrc} alt="OmniQuake" className="h-7 w-auto" />
            <span className="text-sm" style={{ color: BRAND.navy }}>© {new Date().getFullYear()} OmniQuake Marketing</span>
          </div>
          <div className="flex items-center gap-5" style={{ color: BRAND.navy }}>
            <a href="#" aria-label="Twitter" className="transition hover:opacity-80"><Twitter className="size-5" /></a>
            <a href="#" aria-label="GitHub" className="transition hover:opacity-80"><Github className="size-5" /></a>
            <a href="#" aria-label="LinkedIn" className="transition hover:opacity-80"><Linkedin className="size-5" /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
