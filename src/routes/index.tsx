import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowRight, Bell, CheckCircle2, Lock, MessageSquare, Sparkles, Star, Users, Video, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/quickchat/logo";
import { UserAvatar } from "@/components/quickchat/user-avatar";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "QuickChat — Messaging that feels effortless" },
      { name: "description", content: "Real-time chat for teams and friends. Premium UI, end-to-end encrypted, blazing fast." },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-screen flex flex-col">
      <Nav />
      <Hero />
      <Preview />
      <Features />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  );
}

function Nav() {
  return (
    <header className="sticky top-0 z-50 glass-strong border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Logo />
        <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          <a href="#features" className="hover:text-foreground transition">Features</a>
          <a href="#preview" className="hover:text-foreground transition">Preview</a>
          <a href="#testimonials" className="hover:text-foreground transition">Customers</a>
          <a href="#pricing" className="hover:text-foreground transition">Pricing</a>
        </nav>
        <div className="flex items-center gap-2">
          <Button variant="ghost" asChild><Link to="/login">Sign in</Link></Button>
          <Button asChild className="bg-gradient-brand text-primary-foreground shadow-glow">
            <Link to="/signup">Get started</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10" style={{ backgroundImage: "var(--gradient-glow)" }} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-20 pb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium"
        >
          <Sparkles className="h-3.5 w-3.5 text-primary" />
          Now in public beta · v2.0
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
          className="mt-6 font-display text-5xl sm:text-7xl font-bold tracking-tight"
        >
          Messaging that <br className="hidden sm:block" />
          <span className="text-gradient">feels effortless.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground"
        >
          QuickChat brings together the best of WhatsApp, Discord, and Slack — into one beautifully crafted real-time experience for modern teams.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
          className="mt-8 flex items-center justify-center gap-3 flex-wrap"
        >
          <Button asChild size="lg" className="bg-gradient-brand text-primary-foreground shadow-glow h-12 px-6">
            <Link to="/signup">Start chatting free <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="h-12 px-6">
            <Link to="/chat">View live demo</Link>
          </Button>
        </motion.div>
        <div className="mt-8 flex items-center justify-center gap-6 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> Free 14-day trial</span>
          <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> No credit card</span>
        </div>
      </div>
    </section>
  );
}

function Preview() {
  return (
    <section id="preview" className="px-4 sm:px-6 pb-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="relative max-w-6xl mx-auto"
      >
        <div className="absolute -inset-6 bg-gradient-brand opacity-20 blur-3xl rounded-3xl" />
        <div className="relative rounded-3xl border glass-strong p-2 shadow-glow">
          <div className="rounded-2xl bg-background overflow-hidden border">
            <div className="grid grid-cols-12 h-[520px]">
              <div className="col-span-3 bg-sidebar border-r border-sidebar-border p-3 space-y-2">
                <div className="flex items-center gap-2 mb-3"><Logo withText={false} /><div className="h-3 w-20 rounded bg-sidebar-accent" /></div>
                {[1,2,3,4,5].map(i => (
                  <div key={i} className="flex items-center gap-2 p-2 rounded-lg hover:bg-sidebar-accent">
                    <div className="h-8 w-8 rounded-full bg-gradient-brand opacity-80" />
                    <div className="flex-1 space-y-1.5">
                      <div className="h-2 w-2/3 rounded bg-sidebar-accent" />
                      <div className="h-2 w-1/2 rounded bg-sidebar-accent/60" />
                    </div>
                  </div>
                ))}
              </div>
              <div className="col-span-9 flex flex-col">
                <div className="h-14 border-b flex items-center px-4 gap-3 glass-strong">
                  <UserAvatar initials="AN" online />
                  <div><div className="text-sm font-medium">Aria Nakamura</div><div className="text-[10px] text-primary">typing…</div></div>
                </div>
                <div className="flex-1 p-6 space-y-3">
                  <div className="max-w-xs bg-secondary rounded-2xl rounded-bl-md px-4 py-2 text-sm">Just pushed the new design 🎨</div>
                  <div className="ml-auto max-w-xs bg-gradient-brand text-primary-foreground rounded-2xl rounded-br-md px-4 py-2 text-sm">Looks gorgeous!</div>
                  <div className="max-w-xs bg-secondary rounded-2xl rounded-bl-md px-4 py-2 text-sm">Shipping tomorrow ✨</div>
                </div>
                <div className="border-t p-3"><div className="h-10 rounded-xl bg-secondary" /></div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

const features = [
  { icon: Zap, title: "Real-time, no lag", desc: "Messages delivered in milliseconds with optimistic UI and zero jank." },
  { icon: Lock, title: "End-to-end encrypted", desc: "Your conversations stay yours. Signal-grade protocol by default." },
  { icon: Users, title: "Groups & channels", desc: "Organize teams with rich groups, threads, mentions and reactions." },
  { icon: Video, title: "HD voice & video", desc: "Crystal clear 1:1 and group calls with adaptive bitrate." },
  { icon: Bell, title: "Smart notifications", desc: "Get pinged on what matters. Mute the rest with one tap." },
  { icon: MessageSquare, title: "Rich messaging", desc: "Files, voice notes, code blocks, emoji reactions and replies." },
];

function Features() {
  return (
    <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 py-24">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h2 className="font-display text-4xl sm:text-5xl font-bold">Built for the way you actually chat</h2>
        <p className="mt-4 text-muted-foreground">Every detail considered. Every interaction polished. Nothing in the way.</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="group rounded-2xl glass p-6 hover:border-primary/40 transition-all hover:-translate-y-1"
          >
            <div className="h-11 w-11 rounded-xl bg-gradient-brand grid place-items-center shadow-glow">
              <f.icon className="h-5 w-5 text-primary-foreground" />
            </div>
            <h3 className="mt-4 font-semibold text-lg">{f.title}</h3>
            <p className="mt-1.5 text-sm text-muted-foreground">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

const testimonials = [
  { name: "Eva Lindqvist", role: "Head of Design, Northwind", quote: "QuickChat replaced three tools in our stack. The UI is genuinely the best I've used.", avatar: "EL" },
  { name: "Daniel Okafor", role: "CTO, Loom Studio", quote: "It feels native on every device. Our team adopted it in a single afternoon.", avatar: "DO" },
  { name: "Ines Romero", role: "Founder, Bloomly", quote: "Voice notes, reactions, replies — it's everything I missed from Slack and Discord, combined.", avatar: "IR" },
];

function Testimonials() {
  return (
    <section id="testimonials" className="max-w-7xl mx-auto px-4 sm:px-6 py-24">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h2 className="font-display text-4xl sm:text-5xl font-bold">Loved by builders worldwide</h2>
      </div>
      <div className="grid md:grid-cols-3 gap-4">
        {testimonials.map((t) => (
          <div key={t.name} className="rounded-2xl glass p-6">
            <div className="flex gap-1 text-amber-400">{[...Array(5)].map((_,i)=><Star key={i} className="h-4 w-4 fill-current" />)}</div>
            <p className="mt-4 text-sm leading-relaxed">"{t.quote}"</p>
            <div className="mt-5 flex items-center gap-3">
              <UserAvatar initials={t.avatar} />
              <div><div className="text-sm font-medium">{t.name}</div><div className="text-xs text-muted-foreground">{t.role}</div></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section id="pricing" className="max-w-5xl mx-auto px-4 sm:px-6 py-24">
      <div className="relative rounded-3xl glass-strong p-10 sm:p-16 text-center overflow-hidden">
        <div className="absolute inset-0 -z-10 opacity-60" style={{ backgroundImage: "var(--gradient-glow)" }} />
        <h2 className="font-display text-4xl sm:text-5xl font-bold">Ready to chat better?</h2>
        <p className="mt-3 text-muted-foreground max-w-xl mx-auto">Join thousands of teams already living in QuickChat.</p>
        <Button asChild size="lg" className="mt-8 bg-gradient-brand text-primary-foreground shadow-glow h-12 px-8">
          <Link to="/signup">Create your account <ArrowRight className="ml-2 h-4 w-4" /></Link>
        </Button>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
        <Logo />
        <p className="text-xs text-muted-foreground">© 2026 QuickChat. Crafted with care.</p>
        <div className="flex gap-5 text-xs text-muted-foreground">
          <a href="#" className="hover:text-foreground">Privacy</a>
          <a href="#" className="hover:text-foreground">Terms</a>
          <a href="#" className="hover:text-foreground">Contact</a>
        </div>
      </div>
    </footer>
  );
}
