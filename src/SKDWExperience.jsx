import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight, Sparkles, Palette, Code2, Smartphone, BrainCircuit,
  GraduationCap, BriefcaseBusiness, ShoppingBag, Headset, Menu, X,
  CheckCircle2, Globe2, Layers3, MessageCircle, ChevronRight,
} from "lucide-react";
import LegacyPortfolio from "./App.jsx";

const departments = [
  { number: "01", title: "Creative Studio", description: "Brand identity, graphic design, social media creatives, video editing and visual storytelling.", icon: Palette, tags: ["Branding", "Graphics", "Video"] },
  { number: "02", title: "Web Development", description: "Modern, responsive websites, landing pages, business sites and e-commerce experiences.", icon: Code2, tags: ["Websites", "E-commerce", "SEO"] },
  { number: "03", title: "App Development", description: "Mobile-first applications and practical digital products designed around real user needs.", icon: Smartphone, tags: ["Android", "iOS", "PWA"] },
  { number: "04", title: "AI Tools", description: "Useful AI-powered workflows, chat experiences, automation and productivity solutions.", icon: BrainCircuit, tags: ["AI assistants", "Automation", "Workflows"] },
  { number: "05", title: "Education Hub", description: "Learning resources, project guidance and technology education for students and beginners.", icon: GraduationCap, tags: ["Learning", "Projects", "Guidance"] },
  { number: "06", title: "Business Solutions", description: "Digital systems that help small businesses organise work, reach customers and grow.", icon: BriefcaseBusiness, tags: ["Digital setup", "Automation", "Consulting"] },
  { number: "07", title: "Digital Marketplace", description: "A future-ready place to discover digital products, templates, tools and resources.", icon: ShoppingBag, tags: ["Templates", "Downloads", "Resources"] },
  { number: "08", title: "Customer Centre", description: "A central place for enquiries, project updates, support and customer communication.", icon: Headset, tags: ["Enquiries", "Support", "Project updates"] },
];

const steps = [
  ["01", "Tell us what you need", "Share your idea, goals and the outcome you want."],
  ["02", "Plan the right solution", "We clarify the scope, approach, timeline and estimate."],
  ["03", "Build and review", "Work progresses in clear stages with opportunities for feedback."],
  ["04", "Launch and support", "We help you go live and understand the next steps."],
];

function SectionHeading({ eyebrow, title, description, light = false }) {
  return (
    <div className="max-w-2xl">
      <p className={`mb-3 text-xs font-bold uppercase tracking-[0.24em] ${light ? "text-orange-300" : "text-orange-600"}`}>{eyebrow}</p>
      <h2 className={`text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl ${light ? "text-white" : "text-[#171717]"}`}>{title}</h2>
      <p className={`mt-5 text-base leading-7 ${light ? "text-white/65" : "text-[#737373]"}`}>{description}</p>
    </div>
  );
}

export default function SKDWExperience() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showPortfolio, setShowPortfolio] = useState(false);

  if (showPortfolio) {
    return (
      <div>
        <div className="sticky top-0 z-[110] box-border flex h-[49px] min-h-[49px] items-center justify-between border-b border-black/10 bg-white px-5">
          <span className="font-semibold text-[#171717]">Original SKDW Portfolio</span>
          <button onClick={() => { setShowPortfolio(false); window.scrollTo(0, 0); }} className="rounded-full bg-[#171717] px-4 py-2 text-sm font-semibold text-white">Back to Digital World</button>
        </div>
        <LegacyPortfolio />
      </div>
    );
  }

  const closeMenu = () => setMenuOpen(false);
  const enquiryLink = "mailto:nnsaikiran08@gmail.com?subject=Project%20Enquiry%20-%20Sai%20Kiran%20Digital%20World";

  return (
    <div className="min-h-screen overflow-hidden bg-white text-[#202020]">
      <div className="bg-[#171717] px-4 py-2 text-center text-xs font-medium tracking-wide text-white/75">
        One digital partner for your creative, technology and business needs.
      </div>

      <header className="sticky top-0 z-50 border-b border-[#e5e5e5] bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <a href="#home" className="flex items-center gap-3" onClick={closeMenu}>
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#171717] text-sm font-black text-[#ff8a24]">SK</span>
            <span><span className="block text-sm font-extrabold tracking-tight text-[#171717]">SAI KIRAN</span><span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#737373]">Digital World</span></span>
          </a>
          <nav className="hidden items-center gap-7 md:flex">
            {["Home", "Departments", "How it works", "About", "Contact"].map((item) => <a key={item} href={`#${item.toLowerCase().replaceAll(" ", "-")}`} className="text-sm font-semibold text-[#555] transition hover:text-[#f07816]">{item}</a>)}
          </nav>
          <div className="hidden items-center gap-3 md:flex">
            <button onClick={() => setShowPortfolio(true)} className="text-sm font-semibold text-[#555] hover:text-[#f07816]">My Portfolio</button>
            <a href={enquiryLink} className="inline-flex items-center gap-2 rounded-full bg-[#ff8a24] px-5 py-3 text-sm font-bold text-[#171717] transition hover:bg-[#ff9b43]">Start a project <ArrowRight size={16} /></a>
          </div>
          <button aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(!menuOpen)} className="rounded-lg border border-[#e5e5e5] p-2 md:hidden">{menuOpen ? <X size={21} /> : <Menu size={21} />}</button>
        </div>
        {menuOpen && <nav className="border-t border-[#e5e5e5] bg-white px-5 py-4 md:hidden">
          {["Home", "Departments", "How it works", "About", "Contact"].map((item) => <a key={item} onClick={closeMenu} href={`#${item.toLowerCase().replaceAll(" ", "-")}`} className="block border-b border-[#f1f1f1] py-3 text-sm font-semibold">{item}</a>)}
          <button onClick={() => { setShowPortfolio(true); closeMenu(); }} className="mt-4 text-sm font-semibold text-[#f07816]">Open original portfolio</button>
        </nav>}
      </header>

      <main>
        <section id="home" className="relative isolate bg-[#171717]">
          <div className="pointer-events-none absolute -right-40 -top-44 h-[34rem] w-[34rem] rounded-full bg-[#ff8a24]/15 blur-[110px]" />
          <div className="pointer-events-none absolute -bottom-52 left-1/4 h-[28rem] w-[28rem] rounded-full bg-white/5 blur-[100px]" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:py-28 lg:grid-cols-[1.1fr_.9fr] lg:px-8 lg:py-32">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55 }}>
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-semibold text-white/80"><Sparkles size={14} className="text-[#ff8a24]" /> Ideas into digital experiences</div>
              <h1 className="max-w-3xl text-4xl font-black leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl">Build your next big idea <span className="text-[#ff8a24]">with digital confidence.</span></h1>
              <p className="mt-7 max-w-xl text-base leading-8 text-white/65 sm:text-lg">Creative services, web and app development, AI solutions and business support — brought together in one digital destination.</p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a href="#departments" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ff8a24] px-7 py-4 font-bold text-[#171717] transition hover:-translate-y-0.5 hover:bg-[#ffa04d]">Explore departments <ArrowRight size={18} /></a>
                <a href={enquiryLink} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-7 py-4 font-semibold text-white transition hover:bg-white/10"><MessageCircle size={17} /> Talk about your idea</a>
              </div>
              <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-xs font-semibold uppercase tracking-wider text-white/45"><span>Creative</span><span>Technology</span><span>Learning</span><span>Business</span></div>
            </motion.div>
            <motion.div initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .65, delay: .1 }} className="relative mx-auto w-full max-w-lg">
              <div className="absolute -inset-5 rounded-[2rem] bg-[#ff8a24]/10 blur-2xl" />
              <div className="relative rounded-[2rem] border border-white/15 bg-[#242424] p-5 shadow-2xl sm:p-7">
                <div className="flex items-center justify-between border-b border-white/10 pb-5"><div><p className="text-xs font-semibold uppercase tracking-[.2em] text-[#ff8a24]">Your digital partner</p><p className="mt-1 text-lg font-bold text-white">One world. Many possibilities.</p></div><Globe2 className="text-[#ff8a24]" size={28} /></div>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  {departments.map(({ number, title, icon: Icon }) => <a key={number} href="#departments" className="group rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-[#ff8a24]/60 hover:bg-[#ff8a24]/10"><div className="flex items-center justify-between"><Icon size={21} className="text-[#ff8a24]" /><span className="text-[10px] font-bold text-white/30">{number}</span></div><p className="mt-5 text-sm font-bold text-white">{title}</p></a>)}
                </div>
                <div className="mt-4 flex items-center gap-3 rounded-xl bg-[#ff8a24] p-4 text-[#171717]"><Layers3 size={21} /><p className="text-xs font-bold leading-5">From your first idea to your next milestone.</p><ArrowRight size={18} className="ml-auto" /></div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="departments" className="mx-auto max-w-7xl px-5 py-20 sm:py-28 lg:px-8">
          <SectionHeading eyebrow="What we do" title="Eight departments. One digital world." description="Explore the areas where SKDW can help you create, build, learn, operate and grow. Start with the department that matches your goal." />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {departments.map(({ number, title, description, icon: Icon, tags }, index) => <motion.article key={number} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .35, delay: (index % 4) * .05 }} className="group flex min-h-[270px] flex-col rounded-3xl border border-[#e8e8e8] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#ff8a24]/60 hover:shadow-[0_18px_45px_rgba(23,23,23,.08)]">
              <div className="flex items-center justify-between"><span className="text-xs font-bold tracking-widest text-[#aaa]">{number}</span><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#fff3e8] text-[#e87512] transition group-hover:bg-[#ff8a24] group-hover:text-[#171717]"><Icon size={21} /></span></div>
              <h3 className="mt-7 text-lg font-bold text-[#171717]">{title}</h3>
              <p className="mt-3 flex-1 text-sm leading-6 text-[#737373]">{description}</p>
              <div className="mt-5 flex flex-wrap gap-2">{tags.map(tag => <span key={tag} className="rounded-full bg-[#f5f5f5] px-2.5 py-1 text-[10px] font-semibold text-[#666]">{tag}</span>)}</div>
            </motion.article>)}
          </div>
        </section>

        <section id="how-it-works" className="bg-[#f5f5f5] py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <SectionHeading eyebrow="Simple process" title="A clear path from idea to launch." description="Good work starts with understanding. Our process is designed to keep the next step clear at every stage." />
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map(([number, title, description]) => <div key={number} className="rounded-2xl border border-[#e5e5e5] bg-white p-6"><span className="text-sm font-black text-[#f07816]">{number}</span><h3 className="mt-5 text-lg font-bold text-[#171717]">{title}</h3><p className="mt-3 text-sm leading-6 text-[#737373]">{description}</p></div>)}
            </div>
          </div>
        </section>

        <section id="about" className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:py-24 lg:grid-cols-2 lg:items-center lg:px-8">
          <div><SectionHeading eyebrow="About SKDW" title="Technology should make progress easier." description="Sai Kiran Digital World brings creative thinking and practical technology together. The goal is simple: make digital services easier to discover, understand and use — whether you are a student, creator, entrepreneur or growing business." /></div>
          <div className="rounded-[2rem] bg-[#171717] p-8 text-white sm:p-10"><div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ff8a24] text-[#171717]"><CheckCircle2 size={24} /></div><h3 className="mt-7 text-2xl font-bold">Built around your goals</h3><p className="mt-4 leading-7 text-white/65">Start with one service today and expand as your needs grow. The platform is being developed in stages, with customer tools and deeper department experiences planned next.</p><button onClick={() => setShowPortfolio(true)} className="mt-7 inline-flex items-center gap-2 font-bold text-[#ff9b43] hover:text-white">Explore the existing portfolio <ChevronRight size={17} /></button></div>
        </section>

        <section id="contact" className="bg-[#171717] px-5 py-20 sm:py-24">
          <div className="mx-auto flex max-w-7xl flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl"><p className="mb-3 text-xs font-bold uppercase tracking-[.24em] text-[#ff9b43]">Let's get started</p><h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">Have an idea? Let's make it happen.</h2><p className="mt-5 max-w-xl leading-7 text-white/60">Tell us what you are planning. We can discuss the right department and a practical next step.</p></div>
            <a href={enquiryLink} className="inline-flex w-fit items-center gap-3 rounded-full bg-[#ff8a24] px-7 py-4 font-bold text-[#171717] transition hover:-translate-y-0.5 hover:bg-[#ffa04d]">Send an enquiry <ArrowRight size={18} /></a>
          </div>
        </section>
      </main>

      <footer className="bg-[#111] px-5 py-8 text-white/50">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div><p className="font-bold text-white">SAI KIRAN DIGITAL WORLD</p><p className="mt-1 text-xs">Creative ideas. Practical technology. Digital growth.</p></div>
          <div className="flex flex-wrap gap-5 text-xs font-semibold"><a href="#departments" className="hover:text-[#ff8a24]">Departments</a><a href="#about" className="hover:text-[#ff8a24]">About</a><a href="#contact" className="hover:text-[#ff8a24]">Contact</a><button onClick={() => setShowPortfolio(true)} className="hover:text-[#ff8a24]">Original portfolio</button></div>
          <p className="text-xs">© {new Date().getFullYear()} Sai Kiran Digital World</p>
        </div>
      </footer>
    </div>
  );
}
