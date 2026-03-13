import { motion, useReducedMotion, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowUpRight, Plus, X, ArrowRight } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const showcaseImages = [
  "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80",
];

const focusAreas = [
  {
    title: "Algorithms & Data Structures",
    description: "Practice core problem-solving patterns used in USACO and coding contests.",
    highlight: "Core",
  },
  {
    title: "Competition Prep",
    description: "Structured training for contests, timed rounds, and team strategy sessions.",
    highlight: "Contests",
  },
  {
    title: "Hackathon & Build Skills",
    description: "Apply competitive thinking to real projects and software engineering workflows.",
    highlight: "Projects",
  },
];

const faqs = [
  {
    question: "How to join",
    answer:
      "Greenwich CS Team is currently student-run in Greenwich by high school students and is not directly connected to GHS until next fall. To join, use the contact form below.",
  },
  {
    question: "Meeting schedule",
    answer:
      "We meet once every two weeks in person or virtual. We may meet multiple times right before a project deadline or competition.",
  },
  {
    question: "Mission statement",
    answer:
      "The Greenwich Competitive CS Team helps students train for competitions, build strong problem-solving habits, and collaborate on real projects through algorithms, data structures, and practical software engineering.",
  },
  {
    question: "Why we built this",
    answer:
      "We started the Greenwich Competitive CS Team to create a place where students serious about computer science can train together, compete, and push each other to improve. Our goal is to develop top competitive programmers while building real software and representing Greenwich in national competitions.",
  },
];

const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email is required"),
  grade: z.string().optional(),
  codingExperience: z.string().optional(),
  request: z.string().min(10, "Please provide more details about your message"),
});

type MedalDrop = {
  id: number;
  left: number;
  duration: number;
  delay: number;
  size: number;
  rotate: number;
};

const sectionLinks = [
  { href: "#home", label: "Home", id: "home" },
  { href: "#focus", label: "Focus", id: "focus" },
  { href: "#goals", label: "Goals", id: "goals" },
  { href: "#details", label: "Details", id: "details" },
  { href: "#contact", label: "Contact", id: "contact" },
];

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [cursorVariant, setCursorVariant] = useState("default");
  const [medalDrops, setMedalDrops] = useState<MedalDrop[]>([]);
  const [detailsSlide, setDetailsSlide] = useState<"details" | "awards">("details");
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1,
      });

      setCursorPos({
        x: e.clientX,
        y: e.clientY,
      });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("a") || target.closest("button")) {
        setCursorVariant("hover");
      } else if (target.closest(".group.cursor-pointer")) {
        setCursorVariant("project");
      } else {
        setCursorVariant("default");
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    const sections = sectionLinks
      .map((section) => document.getElementById(section.id))
      .filter((section): section is HTMLElement => Boolean(section));

    if (sections.length === 0) return;

    const updateActiveSection = () => {
      const marker = window.scrollY + window.innerHeight * 0.35;
      const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8;

      let currentId = sections[0].id;

      for (let i = 0; i < sections.length; i++) {
        const currentTop = sections[i].offsetTop;
        const nextTop = i < sections.length - 1 ? sections[i + 1].offsetTop : Number.POSITIVE_INFINITY;

        if (marker >= currentTop && marker < nextTop) {
          currentId = sections[i].id;
          break;
        }
      }

      if (nearBottom || marker >= sections[sections.length - 1].offsetTop) {
        currentId = sections[sections.length - 1].id;
      }

      setActiveSection((prev) => (prev === currentId ? prev : currentId));
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);


  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);



  useEffect(() => {
    const scrollToContact = () => {
      const shouldScroll =
        window.location.hash === "#contact" || sessionStorage.getItem("gwcst-scroll-target") === "contact";

      if (!shouldScroll) {
        return;
      }

      sessionStorage.removeItem("gwcst-scroll-target");

      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          const section = document.getElementById("contact");
          section?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
          setActiveSection("contact");
        });
      });
    };

    scrollToContact();
    window.addEventListener("hashchange", scrollToContact);
    return () => window.removeEventListener("hashchange", scrollToContact);
  }, [prefersReducedMotion]);

  const form = useForm<z.infer<typeof contactSchema>>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      grade: "",
      codingExperience: "",
      request: "",
    },
  });

  function triggerMedalRain() {
    if (prefersReducedMotion) {
      return;
    }

    const medals = Array.from({ length: 28 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      duration: 1.9 + Math.random() * 1.6,
      delay: Math.random() * 0.8,
      size: 18 + Math.random() * 20,
      rotate: (Math.random() - 0.5) * 240,
    }));
    setMedalDrops(medals);
    window.setTimeout(() => setMedalDrops([]), 4200);
  }

  function onSubmit(data: z.infer<typeof contactSchema>) {
    const subject = `GWCST Team Contact - ${data.name}`;
    const body = [
      `NAME: ${data.name}`,
      `EMAIL: ${data.email}`,
      `GRADE (OPTIONAL): ${data.grade || ""}`,
      `CODING EXPERIENCE (OPTIONAL): ${data.codingExperience || ""}`,
      "",
      "MESSAGE:",
      data.request,
    ].join("\n");

    window.location.href = `mailto:teddy.aaron@greenwichschools.org?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    form.reset();
    triggerMedalRain();
  }

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const progressWidth = useTransform(smoothProgress, (v) => `${Math.max(0, Math.min(1, v)) * 100}%`);
  const rotateAura = useTransform(smoothProgress, [0, 1], [0, 160]);

  return (
    <div
      ref={containerRef}
      className="bg-background text-foreground min-h-screen font-sans selection:bg-primary selection:text-black overflow-hidden relative"
    >
      <motion.div className="fixed top-0 left-0 h-1 bg-primary z-[120]" style={{ width: progressWidth }} />

      {!prefersReducedMotion && (
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[100] flex items-center justify-center mix-blend-difference hidden md:flex"
        animate={{
          width: cursorVariant === "project" ? 80 : cursorVariant === "hover" ? 48 : 32,
          height: cursorVariant === "project" ? 80 : cursorVariant === "hover" ? 48 : 32,
          x:
            cursorVariant === "project"
              ? cursorPos.x - 40
              : cursorVariant === "hover"
                ? cursorPos.x - 24
                : cursorPos.x - 16,
          y:
            cursorVariant === "project"
              ? cursorPos.y - 40
              : cursorVariant === "hover"
                ? cursorPos.y - 24
                : cursorPos.y - 16,
        }}
        transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.5 }}
      >
        <motion.div
          className="absolute inset-0 rounded-full border border-white flex items-center justify-center bg-transparent backdrop-blur-sm"
          animate={{
            backgroundColor:
              cursorVariant === "project"
                ? "rgba(255,255,255,1)"
                : cursorVariant === "hover"
                  ? "rgba(255,255,255,0.1)"
                  : "transparent",
            borderColor: cursorVariant === "project" ? "transparent" : "rgba(255,255,255,0.5)",
          }}
        >
          {cursorVariant === "project" && (
            <motion.span
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-black text-[10px] font-bold tracking-widest mix-blend-normal"
            >
              VIEW
            </motion.span>
          )}
        </motion.div>
      </motion.div>
      )}

      <div className="fixed inset-0 z-0 pointer-events-none opacity-[0.03] bg-grid-pattern" />
      <motion.div
        className="fixed top-0 left-0 w-[800px] h-[800px] rounded-full bg-primary/10 blur-[120px] z-0 pointer-events-none transition-transform duration-1000 ease-out"
        style={{
          transform: `translate(calc(${mousePosition.x * 20}vw - 50%), calc(${mousePosition.y * 20}vh - 50%))`,
          rotate: prefersReducedMotion ? 0 : rotateAura,
        }}
      />

      {!prefersReducedMotion && medalDrops.length > 0 && (
        <div className="fixed inset-0 pointer-events-none z-[130] overflow-hidden">
          {medalDrops.map((medal) => (
            <motion.div
              key={medal.id}
              initial={{ y: -80, opacity: 0, x: 0, rotate: 0 }}
              animate={{ y: "110vh", opacity: [0, 1, 1, 0.9], x: [0, -12, 14, -8, 0], rotate: medal.rotate }}
              transition={{ duration: medal.duration, delay: medal.delay, ease: "easeIn" }}
              style={{ left: `${medal.left}%`, fontSize: `${medal.size}px` }}
              className="absolute top-0 drop-shadow-[0_0_8px_rgba(255,210,85,0.65)]"
            >
              🏅
            </motion.div>
          ))}
        </div>
      )}

      <nav className="fixed top-0 w-full z-50 px-4 md:px-6 pt-5">
        <div
          className={`max-w-6xl mx-auto rounded-full px-4 md:px-6 py-3 flex justify-between items-center transition-all duration-300 ${
            isScrolled
              ? "border border-primary/25 bg-black/70 shadow-[0_10px_35px_rgba(0,0,0,0.35)] backdrop-blur-xl"
              : "border border-white/10 bg-black/40 backdrop-blur-md"
          }`}
        >
          <a href="#home" className="font-display font-bold text-lg md:text-xl tracking-tighter hover:text-primary transition-colors">
            GWCST
          </a>
          <a
            href="/founders"
            onClick={triggerMedalRain}
            className="group flex items-center gap-2 text-xs md:text-sm font-medium hover:text-primary transition-colors"
          >
            Meet the Founders
            <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-primary group-hover:text-black transition-colors">
              <ArrowUpRight size={15} className="group-hover:rotate-45 transition-transform duration-300" />
            </div>
          </a>
        </div>
      </nav>

      <div className="fixed bottom-4 md:bottom-6 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-1.5rem)] md:w-auto">
        <div className={`rounded-full px-3 md:px-4 py-2 flex items-center justify-center gap-1 md:gap-2 overflow-x-auto transition-all duration-300 ${isScrolled ? "border border-primary/20 bg-black/70 shadow-[0_10px_25px_rgba(0,0,0,0.35)] backdrop-blur-xl" : "border border-white/10 bg-black/50 backdrop-blur-md"}`}>
          {sectionLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={activeSection === item.id ? "page" : undefined}
              className={`relative px-3 py-1.5 text-[11px] md:text-xs uppercase tracking-wider rounded-full whitespace-nowrap transition-colors ${
                activeSection === item.id ? "text-black" : "text-muted-foreground hover:text-white"
              }`}
            >
              {activeSection === item.id && (
                <motion.span
                  layoutId="active-section-pill"
                  className="absolute inset-0 rounded-full bg-primary"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </a>
          ))}
        </div>
      </div>

      <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 pb-24 md:pb-32 z-10">
        <div className="max-w-6xl mx-auto px-4 md:px-6 relative w-full h-full flex flex-col items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-center z-20 relative"
          >
            <h1 className="font-display text-[13vw] md:text-[120px] leading-[0.82] font-bold tracking-tighter uppercase">
              Greenwich
              <br />
              <span className="text-outline hover:text-primary transition-colors duration-500">Competitive CS Team</span>
            </h1>
            <p className="mt-6 md:mt-8 text-base md:text-2xl text-muted-foreground max-w-3xl mx-auto font-light">
              Student-run in Greenwich by high school students focused on competitive programming, problem solving, and CS team training.
            </p>
          </motion.div>

          <div className="absolute inset-0 z-10 pointer-events-none perspective-1000">
            <motion.div
              className="absolute top-[15%] left-[10%] w-48 md:w-64 aspect-video rounded-xl overflow-hidden shadow-2xl border border-white/10"
              style={{ x: prefersReducedMotion ? 0 : mousePosition.x * -40, y: prefersReducedMotion ? 0 : mousePosition.y * -40, rotateX: prefersReducedMotion ? 0 : mousePosition.y * 10, rotateY: prefersReducedMotion ? 0 : mousePosition.x * 10 }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
            >
              <img src={showcaseImages[0]} alt="Programming setup" className="w-full h-full object-cover" />
            </motion.div>

            <motion.div
              className="absolute bottom-[10%] right-[5%] w-56 md:w-72 aspect-video rounded-xl overflow-hidden shadow-2xl border border-white/10"
              style={{ x: prefersReducedMotion ? 0 : mousePosition.x * 60, y: prefersReducedMotion ? 0 : mousePosition.y * 60, rotateX: prefersReducedMotion ? 0 : mousePosition.y * -15, rotateY: prefersReducedMotion ? 0 : mousePosition.x * -15 }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
            >
              <img src={showcaseImages[1]} alt="Competitive coding" className="w-full h-full object-cover" />
            </motion.div>
          </div>
        </div>
      </section>

      <section id="focus" className="py-20 md:py-24 px-4 md:px-6 z-10 relative bg-background/60 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-display text-5xl md:text-6xl font-bold tracking-tighter uppercase">Club Focus</h2>
            <p className="text-muted-foreground mt-4">Three training tracks, one competitive team.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {focusAreas.map((area, i) => (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={prefersReducedMotion ? undefined : { y: -10, rotateX: -5, rotateY: i % 2 === 0 ? -4 : 4 }}
                className="group rounded-2xl border border-white/10 bg-black/40 p-7 relative overflow-hidden perspective-1000"
              >
                <motion.div
                  className="absolute -top-20 -right-10 w-40 h-40 rounded-full bg-primary/20 blur-2xl"
                  animate={prefersReducedMotion ? { opacity: 0.35, scale: 1 } : { scale: [1, 1.2, 1], opacity: [0.35, 0.55, 0.35] }}
                  transition={prefersReducedMotion ? { duration: 0.2 } : { duration: 3.5, repeat: Infinity, delay: i * 0.5 }}
                />
                <div className="relative z-10 preserve-3d">
                  <div className="inline-flex items-center px-3 py-1 rounded-full border border-primary/30 text-primary text-[10px] uppercase tracking-widest mb-4">
                    {area.highlight}
                  </div>
                  <h3 className="font-display text-2xl mb-3 group-hover:text-primary transition-colors">{area.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{area.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="goals" className="py-24 md:py-32 px-4 md:px-6 z-10 relative bg-accent/20 border-y border-white/5">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-5xl md:text-7xl font-bold tracking-tighter uppercase mb-20 text-center">Goals</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            <div className="hidden md:block absolute top-[24px] left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />

            {[
              { num: "01", title: "Train", desc: "Prepare students for USACO, national coding contests, and hackathons." },
              { num: "02", title: "Teach", desc: "Cover algorithms, data structures, and practical software engineering." },
              { num: "03", title: "Compete", desc: "Build a collaborative Greenwich team that represents the school with integrity." },
            ].map((step, i) => (
              <div key={i} className="relative z-10 flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-background border border-primary text-primary flex items-center justify-center font-mono font-bold mb-8 shadow-[0_0_15px_rgba(0,255,255,0.3)]">
                  {step.num}
                </div>
                <h3 className="font-display text-2xl font-bold mb-4">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed max-w-xs">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="details" className="py-24 md:py-32 px-4 md:px-6 z-10 relative">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center justify-between mb-10">
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tighter uppercase">Team Details</h2>
            <div className="flex gap-2 border border-white/10 rounded-full p-1 bg-black/30">
              <button
                type="button"
                onClick={() => setDetailsSlide("details")}
                className={`px-4 py-1.5 rounded-full text-xs uppercase tracking-wider transition-colors ${
                  detailsSlide === "details" ? "bg-primary text-black" : "text-muted-foreground hover:text-white"
                }`}
              >
                Overview
              </button>
              <button
                type="button"
                onClick={() => setDetailsSlide("awards")}
                className={`px-4 py-1.5 rounded-full text-xs uppercase tracking-wider transition-colors ${
                  detailsSlide === "awards" ? "bg-primary text-black" : "text-muted-foreground hover:text-white"
                }`}
              >
                Awards
              </button>
            </div>
          </div>

          {detailsSlide === "details" ? (
            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <FAQItem key={i} question={faq.question} answer={faq.answer} />
              ))}
            </div>
          ) : (
            <div className="space-y-4 text-center">
              <div className="rounded-2xl border border-white/10 bg-black/30 p-8 md:p-10 text-center">
                <p className="text-muted-foreground mb-6">
                  See our recent awards!
                </p>
                <a
                  href="https://docs.google.com/spreadsheets/d/13gDZEFPBjDOyb7VbjV_7uPEXWIMP1AzU4_i7t9vApVE/edit?usp=sharing"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-black font-bold uppercase tracking-wider hover:brightness-110 transition"
                >
                  Open Awards Sheet
                  <ArrowUpRight size={16} />
                </a>
              </div>
              <a
                href="https://docs.google.com/document/d/1nbkwnWsgW1nkI7uUiC8d3GTBcoj86eTzcB_FWEjLJZU/edit?tab=t.0"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[11px] text-muted-foreground/70 hover:text-muted-foreground transition-colors"
              >
                Team members only: upcoming competition plan
                <ArrowUpRight size={12} />
              </a>
            </div>
          )}
        </div>
      </section>

      <section id="contact" className="py-24 md:py-32 px-4 md:px-6 z-10 relative bg-black border-t border-white/10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16">
          <div>
            <h2 className="font-display text-5xl md:text-7xl font-bold tracking-tighter uppercase mb-8">
              Join the<br />
              <span className="text-primary">team.</span>
            </h2>

            <div className="space-y-6 text-muted-foreground font-mono text-sm">
              <p>We’d love to hear from you. Submit the form and we’ll reply within 48 hours.</p>
            </div>
          </div>

          <div className="bg-accent/30 p-8 md:p-12 rounded-2xl border border-white/5">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs uppercase tracking-wider text-muted-foreground">NAME</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Student Name"
                            className="bg-black/50 border-white/10 focus:border-primary focus:bg-black transition-all rounded-none border-t-0 border-x-0 border-b px-0 h-12 focus-visible:ring-0 placeholder:text-white/20"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs uppercase tracking-wider text-muted-foreground">EMAIL</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="name@example.com"
                            className="bg-black/50 border-white/10 focus:border-primary focus:bg-black transition-all rounded-none border-t-0 border-x-0 border-b px-0 h-12 focus-visible:ring-0 placeholder:text-white/20"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="grade"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs uppercase tracking-wider text-muted-foreground">GRADE (OPTIONAL)</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="9, 10, 11, 12"
                            className="bg-black/50 border-white/10 focus:border-primary focus:bg-black transition-all rounded-none border-t-0 border-x-0 border-b px-0 h-12 focus-visible:ring-0 placeholder:text-white/20"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="codingExperience"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs uppercase tracking-wider text-muted-foreground">CODING EXPERIENCE (OPTIONAL)</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Beginner / Intermediate / Advanced"
                            className="bg-black/50 border-white/10 focus:border-primary focus:bg-black transition-all rounded-none border-t-0 border-x-0 border-b px-0 h-12 focus-visible:ring-0 placeholder:text-white/20"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="request"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs uppercase tracking-wider text-muted-foreground">MESSAGE</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Tell us what you want to work on this season..."
                          className="bg-black/50 border-white/10 focus:border-primary focus:bg-black transition-all rounded-none border-t-0 border-x-0 border-b px-0 min-h-[120px] focus-visible:ring-0 resize-none placeholder:text-white/20"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <button
                  type="submit"
                  onClick={triggerMedalRain}
                  className="group w-full py-4 bg-white text-black font-bold uppercase tracking-widest hover:bg-primary hover:text-black transition-colors duration-300 flex items-center justify-center gap-3 mt-8"
                >
                  Send Email
                  <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                </button>
              </form>
            </Form>
          </div>
        </div>
      </section>

      <footer className="py-8 px-6 text-center border-t border-white/5 bg-black">
        <p className="text-muted-foreground text-xs font-mono">Greenwich Competitive CS Team</p>
        <p className="text-[10px] text-muted-foreground/70 mt-2">designed by Zylos.us</p>
      </footer>
    </div>
  );
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-white/10 overflow-hidden">
      <button onClick={() => setIsOpen(!isOpen)} className="w-full py-6 flex justify-between items-center text-left group">
        <h3 className="font-display text-xl md:text-2xl group-hover:text-primary transition-colors">{question}</h3>
        <div className="relative w-8 h-8 flex items-center justify-center rounded-full border border-white/20 group-hover:border-primary transition-colors flex-shrink-0 ml-4">
          <motion.div initial={false} animate={{ rotate: isOpen ? 90 : 0, opacity: isOpen ? 0 : 1 }} className="absolute">
            <Plus size={16} />
          </motion.div>
          <motion.div initial={false} animate={{ rotate: isOpen ? 0 : -90, opacity: isOpen ? 1 : 0 }} className="absolute">
            <X size={16} className="text-primary" />
          </motion.div>
        </div>
      </button>

      <motion.div
        initial={false}
        animate={{
          height: isOpen ? "auto" : 0,
          opacity: isOpen ? 1 : 0,
          marginBottom: isOpen ? 24 : 0,
        }}
        className="overflow-hidden"
      >
        <p className="text-muted-foreground font-light leading-relaxed pr-12">{answer}</p>
      </motion.div>
    </div>
  );
}
