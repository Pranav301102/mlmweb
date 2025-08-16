"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Sparkles, Clock, Star, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";

// ----------------
// Helpers
// ----------------
const Section = ({ id, className = "", children }: { id: string, className?: string, children: React.ReactNode }) => (
  <section id={id} className={`relative w-full max-w-6xl mx-auto px-4 sm:px-6 ${className}`}>{children}</section>
);

// Placeholder blog tiles for "What mums are reading"
const BLOGS = [
  { title: "Coming Soon • #1", excerpt: "Placeholder article. Subscribe to be first to read." },
  { title: "Coming Soon • #2", excerpt: "Placeholder article. Subscribe to be first to read." },
  { title: "Coming Soon • #3", excerpt: "Placeholder article. Subscribe to be first to read." },
  { title: "Coming Soon • #4", excerpt: "Placeholder article. Subscribe to be first to read." },
  { title: "Coming Soon • #5", excerpt: "Placeholder article. Subscribe to be first to read." },
];

// Community blocks (moved from carousel)
const COMMUNITY = [
  { icon: Sparkles, title: "Instant Clarity", copy: "Ready‑made checklists to untangle the week's to‑dos—move with confidence." },
  { icon: Clock, title: "Weekday Calm", copy: "30‑minute dinner ideas & kid‑approved activities for the 5 p.m. crunch." },
  { icon: Star, title: "Career Lift", copy: "Bite‑size negotiation & leadership moves to keep your ambition shining." },
  { icon: Users, title: "Real Connection", copy: "A judgement‑free circle of mums who get the juggle—real talk, real support." },
];

function BlogsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByCard = (dir = 1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector(".blog-card");
    const step = card ? card.getBoundingClientRect().width + 16 : 300;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <div className="py-8 sm:py-10">
      <Section id="reading" className="py-12 sm:py-16">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">What mums are reading</h2>
          <div className="flex items-center gap-2">
            <Button variant="secondary" size="sm" onClick={() => scrollByCard(-1)} className="rounded-full w-8 h-8 p-0"><ArrowLeft size={16} /></Button>
            <Button variant="secondary" size="sm" onClick={() => scrollByCard(1)} className="rounded-full w-8 h-8 p-0"><ArrowRight size={16} /></Button>
          </div>
        </div>
        <div ref={trackRef} className="overflow-hidden">
          <div className="flex -ml-4">
            {BLOGS.map((b, i) => (
              <div key={i} className="pl-4 min-w-full sm:min-w-[50%] md:min-w-[33.33%]">
                <Card className="h-full">
                  <CardHeader>
                    <CardTitle>{b.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{b.excerpt}</p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </div>
  );
}

export default function MumsLikeMeLanding() {
  const [count, setCount] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState<{message: string, type: 'success' | 'error' | ''}>({
    message: '',
    type: ''
  });

  useEffect(() => {
    const target = 2147;
    let frame = 0;
    const id = setInterval(() => {
      frame += 1;
      const t = 1 - Math.pow(1 - Math.min(frame / 60, 1), 3);
      const next = Math.min(target, Math.floor(t * target));
      setCount(next);
      if (next >= target) clearInterval(id);
    }, 16);
    return () => clearInterval(id);
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const email = formData.get("email") as string;

    if (!email || !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email)) {
      setFormStatus({
        message: 'Please enter a valid email address.',
        type: 'error'
      });
      return;
    }
    
    setIsSubmitting(true);
    setFormStatus({message: '', type: ''});
    
    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });
      
      const data = await response.json();
      console.log('Response status:', response.status, 'Response ok:', response.ok);
      console.log('Response data:', data);

      if (response.ok && data.success) {
        setFormStatus({
          message: `Thanks! Check your inbox to confirm: ${email}`,
          type: 'success'
        });
        form.reset();
      } else {
        setFormStatus({
          message: data.error || 'Something went wrong. Please try again.',
          type: 'error'
        });
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setFormStatus({
        message: 'Connection error. Please try again later.',
        type: 'error'
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F9F7F5] via-white to-[#F9F7F5] text-slate-900">
      {/* HERO (email-only) */}
      <div className="relative overflow-hidden">
        {/* soft hero background */}
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(1000px_600px_at_10%_-20%,rgba(252,238,241,0.7),transparent_60%),radial-gradient(900px_500px_at_90%_-10%,rgba(0,75,87,0.06),transparent_60%)]" />
        {/* floating blush bubble */}
        <div aria-hidden className="absolute -right-12 -top-16 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(252,238,241,.7),transparent_60%)] blur-sm" />

        <Section id="hero" className="pt-12 sm:pt-16 md:pt-24 pb-8 sm:pb-12 md:pb-14">
          <div className="grid gap-8 md:gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7">
              <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight tracking-tight text-[#004B57]">
                Shine in every role, Mum.
              </motion.h1>
              <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.05 }} className="mt-3 sm:mt-4 text-base sm:text-lg text-slate-700 max-w-prose">
                Cheering on the amazing mum you are with real wisdom and intelligent experiences.
              </motion.p>

              {/* EMAIL-ONLY FORM */}
              <form onSubmit={handleSubmit} className="mt-5 sm:mt-6 grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-3 bg-white/80 p-3 sm:p-4 rounded-2xl shadow-sm border w-full max-w-xl">
                <div>
                  <Label htmlFor="email" className="sr-only">Email</Label>
                  <Input id="email" name="email" type="email" inputMode="email" autoComplete="email" required placeholder="Enter your email" className="h-11 bg-white" disabled={isSubmitting} />
                </div>
                <Button type="submit" className="rounded-xl h-11 px-5 bg-[#004B57] text-white hover:bg-[#003845]" disabled={isSubmitting}>
                  {isSubmitting ? 'Joining...' : 'Join Us Today'}
                </Button>
              </form>
              {formStatus.message && (
                <p className={`text-sm mt-2 ${formStatus.type === 'error' ? 'text-red-600' : 'text-green-600'}`}>
                  {formStatus.message}
                </p>
              )}
              <p className="text-xs sm:text-sm text-[#2c5b62] mt-2">More mums are coming together in our community · 100% free · Unsubscribe anytime</p>
            </div>

            {/* Decorative hero art (kept light) */}
            <div className="lg:col-span-5 hidden md:block">
              <div className="aspect-[4/3] rounded-3xl border shadow-inner p-0.5 bg-gradient-to-br from-[#FCEEF1] to-white">
                <div className="h-full w-full rounded-[calc(theme(borderRadius.3xl)-2px)] bg-[conic-gradient(from_180deg_at_50%_50%,rgba(0,75,87,.06),transparent_25%,rgba(0,75,87,.06)_50%,transparent_75%,rgba(0,75,87,.06)_100%)] opacity-50" />
              </div>
            </div>
          </div>
        </Section>
      </div>

            {/* BLOGS CAROUSEL — Section 2 (placeholders only) */}
      {/* <BlogsCarousel /> */}

      <Section id="coming-soon" className="py-12 sm:py-16 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#004B57]">Something special is coming soon!!</h2>
      </Section>

      SOCIAL PROOF BAR
      <div className="relative w-full border-y bg-white/80">
        <div aria-hidden className="absolute inset-x-0 -top-10 h-10 bg-[radial-gradient(24px_10px_at_center,#FCEEF1,transparent_70%)] opacity-60" />
        <Section id="social-proof" className="py-3 sm:py-4">
          <div className="text-center text-xs sm:text-sm">
            <span className="font-medium">{count.toLocaleString()} working mums joined this month</span>
            <span className="text-muted-foreground"> · 100% free · Unsubscribe anytime</span>
          </div>
        </Section>
      </div>

      {/* INSIDE EACH EDITION */}
      <Section id="inside" className="py-10 sm:py-12">
        <div aria-hidden className="pointer-events-none absolute -z-10 -left-24 top-0 h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(0,75,87,.08),transparent_60%)]" />
        <div className="max-w-3xl mx-auto text-center mb-6 sm:mb-8">
          <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight text-[#004B57]">Inside each edition</h3>
          <p className="text-slate-600 mt-2 text-sm sm:text-base">Quick wins you can act on before your coffee cools.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          <Card className="rounded-2xl overflow-hidden">
            <div className="h-1 bg-gradient-to-r from-[#FCEEF1] to-transparent" />
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center justify-between w-full text-base sm:text-lg">
                <span>Tuesday — Time‑Saver Brief</span>
                <Badge variant="secondary">~2 min</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-slate-700">
              <div className="flex items-start gap-2"><Check className="h-4 w-4 mt-0.5" />3‑item priority checklist</div>
              <div className="flex items-start gap-2"><Check className="h-4 w-4 mt-0.5" />Peer‑sourced hack of the week</div>
              <div className="flex items-start gap-2"><Check className="h-4 w-4 mt-0.5" />AI prompt to delegate one task</div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl overflow-hidden">
            <div className="h-1 bg-gradient-to-r from-[#004B57] to-transparent/0" />
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center justify-between w-full text-base sm:text-lg">
                <span>Friday — Recharge Round‑up</span>
                <Badge variant="secondary">~3 min</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-slate-700">
              <div className="flex items-start gap-2"><Check className="h-4 w-4 mt-0.5" />Weekend family idea</div>
              <div className="flex items-start gap-2"><Check className="h-4 w-4 mt-0.5" />5‑minute self‑care micro‑moment</div>
              <div className="flex items-start gap-2"><Check className="h-4 w-4 mt-0.5" />Career compass: one growth tip</div>
            </CardContent>
          </Card>
        </div>
      </Section>

      {/* WHY WE EXIST */}
      <Section id="why" className="py-10 sm:py-12">
        <div className="grid md:grid-cols-5 gap-5 md:gap-6 items-start">
          <div className="md:col-span-3">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight text-[#004B57]">Why we exist</h3>
            <p className="mt-3 text-slate-700 text-sm sm:text-base">We built Mums Like Me after one too many "how do you do it all?" comments. Spoiler: nobody does it all. Together, we swap shortcuts, cheer small wins, and keep our brightest ambitions alive—without losing the bedtime story.</p>
          </div>
          <div className="md:col-span-2 grid gap-3">
            {[{
              title: "Built by working mums",
              copy: "Field‑tested by a project deadline and a nursery pickup.",
            }, {
              title: "Radically bite‑size",
              copy: "If it takes over five minutes to read, it's out.",
            }, {
              title: "Progress over perfection",
              copy: "Ship a 10% improvement each week and compound it.",
            }].map((item) => (
              <Card key={item.title} className="rounded-2xl overflow-hidden">
                <div className="h-1 bg-gradient-to-r from-[#FCEEF1] to-transparent" />
                <CardContent className="p-4">
                  <div className="font-medium text-sm sm:text-base">{item.title}</div>
                  <div className="text-xs sm:text-sm text-muted-foreground">{item.copy}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      {/* COMMUNITY — now shows the 4 themed blocks */}
      <Section id="community" className="py-10 sm:py-12">
        <div aria-hidden className="pointer-events-none absolute -z-10 -right-24 top-8 h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(252,238,241,.7),transparent_60%)]" />
        <div className="max-w-3xl mx-auto text-center mb-5 sm:mb-6">
          <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight text-[#004B57]">Community sneak‑peek</h3>
          <p className="text-slate-600 text-sm sm:text-base">Four ways mums are using Mums Like Me this week.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {COMMUNITY.map(({ icon: Icon, title, copy }) => (
            <Card key={title} className="rounded-2xl overflow-hidden">
              <div className="h-20 bg-[linear-gradient(180deg,rgba(0,75,87,.08),transparent)]" />
              <CardContent className="p-3 sm:p-4">
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-full bg-[#FCEEF1] border flex items-center justify-center"><Icon className="h-4 w-4 text-[#004B57]" /></div>
                  <div className="font-medium text-sm sm:text-base text-[#004B57]">{title}</div>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 mt-2">{copy}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* PERKS */}
      <div className="bg-gradient-to-r from-[#FCEEF1] to-teal-50 border-y">
        <Section id="perks" className="py-8 sm:py-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="md:max-w-3xl">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight text-[#004B57]">Reserve your Founding Mum badge (first 1,000 only)</h3>
              <ul className="mt-3 grid sm:grid-cols-2 gap-2 text-sm text-slate-700">
                {["Permanent Founder badge","Early access to expert Q&As","Lifetime discount on future AI concierge","Your feedback steers features"].map((p) => (
                  <li key={p} className="flex items-start gap-2"><Check className="h-4 w-4 mt-0.5 shrink-0" />{p}</li>
                ))}
              </ul>
            </div>
            <div className="shrink-0">
              <Button size="lg" className="rounded-2xl bg-[#004B57] text-white hover:bg-[#003845]">I'm in—save my spot</Button>
            </div>
          </div>
        </Section>
      </div>

      {/* FAQ */}
      <Section id="faq" className="py-10 sm:py-12">
        <div className="max-w-3xl mx-auto">
          <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight text-center text-[#004B57]">Questions, answered</h3>
          <Accordion type="single" collapsible className="mt-5 sm:mt-6">
            <AccordionItem value="q1">
              <AccordionTrigger className="text-left">Will this always be free?</AccordionTrigger>
              <AccordionContent>The core newsletter stays free forever. Optional add‑ons (AI credits, in‑person events) will be strictly opt‑in.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="q2">
              <AccordionTrigger className="text-left">How much time will this take me?</AccordionTrigger>
              <AccordionContent>Under five minutes total reading time—by design.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="q3">
              <AccordionTrigger className="text-left">What if I'm on maternity leave or between jobs?</AccordionTrigger>
              <AccordionContent>You're welcome here. Many of our earliest members are charting next steps; the content flexes with you.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="q4">
              <AccordionTrigger className="text-left">How do you protect my data?</AccordionTrigger>
              <AccordionContent>We use secure forms, never sell or share your info, and include one‑click unsubscribe in every email.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="q5">
              <AccordionTrigger className="text-left">Can dads join?</AccordionTrigger>
              <AccordionContent>We love supportive partners, but our content and community are optimised for mothers' experiences.</AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </Section>

      {/* CLOSING FORM (kept lightweight) */}
      <div className="border-t bg-white/80">
        <Section id="closing" className="py-10 sm:py-12">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight text-[#004B57]">Shine in every role—grow as the amazing mum you already are.</h3>
            <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-3 max-w-lg mx-auto">
              <Input type="email" name="email" required placeholder="Enter your email" className="h-11 bg-white" disabled={isSubmitting} />
              <Button type="submit" className="rounded-xl h-11 px-5 bg-[#004B57] text-white hover:bg-[#003845]" disabled={isSubmitting}>
                {isSubmitting ? 'Joining...' : 'Let\'s do this'}
              </Button>
            </form>
            {formStatus.message && (
              <p className={`text-sm mt-2 ${formStatus.type === 'error' ? 'text-red-600' : 'text-green-600'}`}>
                {formStatus.message}
              </p>
            )}
            <div className="text-[11px] sm:text-xs text-muted-foreground mt-2">We never share your data. Unsubscribe anytime.</div>
          </div>
        </Section>
      </div>

      {/* FOUNDER LETTER */}
      <Section id="founder" className="py-12 sm:py-14">
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Full letter content (always visible) */}
          <div className="lg:col-span-8">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight text-[#004B57]">A letter from the founder</h3>
            <article className="mt-4 bg-white rounded-2xl border shadow-sm p-5 sm:p-6">
              <div className="space-y-4 text-slate-800 text-sm sm:text-[15px] leading-relaxed">
                <p>To every mum who's ever paused her dream to lift someone else's,</p>
                <p>Welcome to mumslikeme — a space born from a life lived alongside three extraordinary women: my wife and our two daughters.</p>
                <p>For over 25 years, I've been the quiet observer of their grit, grace, and growth. I've watched my wife build and nurture a business through every season of life — while never once letting our home lose its warmth. I've seen my daughters grow from playful girls into powerful professionals, navigating the world with heart and ambition. I've watched them navigate life's ups and downs—balancing ambition, care, laughter, and sacrifice.</p>
                <p>They've taught me patience, resilience, vulnerability, and above all, strength that doesn't need to shout.</p>
                <p>mumslikeme is a tribute to them — and to you.</p>
                <p>This platform is not just a website. It's a safe, trusted space where working mothers can find help for mom, share their stories, solve problems, laugh out loud, cry in solidarity, and simply be yourself—confident, vulnerable, and empowered. Without filters. Without judgment. Without fear.</p>
                <p>Here, you'll find a mums support community that sees you fully — as a woman, a mother, a professional, and a dreamer. We're building a digital village where you can:</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Discover inspiration from mums like you</li>
                  <li>Seek support for personal, financial, and wellness goals</li>
                  <li>Shop curated offerings tailored for you and your world</li>
                  <li>Share your voice, ideas, and journey in your own words</li>
                </ul>
                <p>Our mission is to make mumslikeme your daily go-to space — a working mothers hub and trusted companion for your highs, your lows, and everything in between.</p>
                <p>Because you give so much of yourself, it's time someone built something for you.</p>
                <p>With gratitude and admiration,</p>
              </div>
              <div className="mt-6 flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-gradient-to-br from-[#FCEEF1] to-white border" />
                <div>
                  <div className="font-medium text-sm">Ronak Bhatt</div>
                  <div className="text-xs text-slate-500">Founder, mumslike.me</div>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                <Button variant="secondary" className="rounded-xl">Contact us</Button>
              </div>
            </article>
          </div>

          {/* Visual (optional) */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl border bg-gradient-to-br from-[#FCEEF1] to-white h-56 md:h-full flex items-center justify-center text-xs sm:text-sm text-slate-600">
              Founder photo / brand image
            </div>
          </div>
        </div>
      </Section>

      {/* FOOTER */}
      <footer className="py-8 sm:py-10">
        <Section id="footer">
          <div className="flex flex-col md:flex-row items-center justify-between gap-2 text-[11px] sm:text-xs text-slate-500">
            <div>© 2025 Mums Like Me</div>
            <div>Questions? <a href="#" className="underline">hello@mumslikeme.com</a></div>
            <div>Your always‑on co‑pilot, empowering you to shine in every role.</div>
          </div>
        </Section>
      </footer>
    </div>
  );
}
