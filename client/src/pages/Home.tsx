import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowUpRight, Plus, X, ArrowRight, Mail } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const projects = [
  {
    title: "Competition Training",
    tags: ["USACO", "Algorithms", "Practice"],
    year: "2025",
    image:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Hackathon Prep",
    tags: ["Teamwork", "Rapid Build", "Engineering"],
    year: "2025",
    image:
      "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Problem Solving Sessions",
    tags: ["Beginner Friendly", "Mentorship", "Growth"],
    year: "2026",
    image:
      "https://images.unsplash.com/photo-1518773553398-650c184e0bb3?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Team Competition Season",
    tags: ["Contests", "Strategy", "Greenwich"],
    year: "2026",
    image:
      "https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?auto=format&fit=crop&w=1200&q=80",
  },
];

const faqs = [
  {
    question: "Club application window",
    answer:
      "Accepted November 1, 2025 - January 15, 2026 for the 2025-2026 school year.",
  },
  {
    question: "Meeting schedule",
    answer:
      "Day/Cycle: N/A • Time: 2:35 • Location/Room #: N/A • Frequency: once every two weeks (may increase near competition deadlines).",
  },
  {
    question: "Mission statement",
    answer:
      "The Greenwich Competitive CS Team prepares students for computer science competitions and helps members build advanced programming and problem-solving skills through collaborative training in algorithms, data structures, and real-world software engineering practices.",
  },
  {
    question: "Founding members",
    answer:
      "Teddy Aaron (Grade 11, teddy.aaron@greenwichschools.org) and Jack Wendell (Grade 11, jwendell@brunswickschool.org).",
  },
];

const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email is required"),
  grade: z.string().optional(),
  codingExperience: z.string().optional(),
  request: z.string().min(10, "Please provide more details about your interest"),
});

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [cursorVariant, setCursorVariant] = useState("default");

  useEffect(() => {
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
  }, []);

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

  function onSubmit(data: z.infer<typeof contactSchema>) {
    console.log(data);
    form.reset();
  }

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  useTransform(smoothProgress, [0, 1], [0, 0]);

  return (
    <div
      ref={containerRef}
      className="bg-background text-foreground min-h-screen font-sans selection:bg-primary selection:text-black overflow-hidden relative"
    >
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

      <div className="fixed inset-0 z-0 pointer-events-none opacity-[0.03] bg-grid-pattern" />
      <div
        className="fixed top-0 left-0 w-[800px] h-[800px] rounded-full bg-primary/10 blur-[120px] z-0 pointer-events-none transition-transform duration-1000 ease-out"
        style={{
          transform: `translate(calc(${mousePosition.x * 20}vw - 50%), calc(${mousePosition.y * 20}vh - 50%))`,
        }}
      />

      <nav className="fixed top-0 w-full z-50 p-6 flex justify-between items-center mix-blend-difference">
        <div className="font-display font-bold text-xl tracking-tighter">GWCST</div>
        <a href="#contact" className="group flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors">
          Join interest list
          <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-primary group-hover:text-black transition-colors">
            <ArrowUpRight size={16} className="group-hover:rotate-45 transition-transform duration-300" />
          </div>
        </a>
      </nav>

      <section className="relative min-h-screen flex items-center justify-center pt-20 pb-32 z-10">
        <div className="max-w-7xl mx-auto px-6 relative w-full h-full flex flex-col items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-center z-20 relative"
          >
            <h1 className="font-display text-[11vw] md:text-[120px] leading-[0.8] font-bold tracking-tighter uppercase">
              Greenwich
              <br />
              <span className="text-outline hover:text-primary transition-colors duration-500">Competitive CS Team</span>
            </h1>
            <p className="mt-8 text-lg md:text-2xl text-muted-foreground max-w-3xl mx-auto font-light">
              Club Application 2025-2026 • Proposed Club Name: Greenwich Competitive CS Team.
            </p>
          </motion.div>

          <div className="absolute inset-0 z-10 pointer-events-none perspective-1000">
            <motion.div
              className="absolute top-[15%] left-[10%] w-48 md:w-64 aspect-video rounded-xl overflow-hidden shadow-2xl border border-white/10"
              style={{ x: mousePosition.x * -40, y: mousePosition.y * -40, rotateX: mousePosition.y * 10, rotateY: mousePosition.x * 10 }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
            >
              <img src={projects[0].image} alt="Programming setup" className="w-full h-full object-cover" />
            </motion.div>

            <motion.div
              className="absolute bottom-[10%] right-[5%] w-56 md:w-72 aspect-video rounded-xl overflow-hidden shadow-2xl border border-white/10"
              style={{ x: mousePosition.x * 60, y: mousePosition.y * 60, rotateX: mousePosition.y * -15, rotateY: mousePosition.x * -15 }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
            >
              <img src={projects[1].image} alt="Competitive coding" className="w-full h-full object-cover" />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-32 px-6 z-10 relative bg-background/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-16">
            <h2 className="font-display text-5xl md:text-7xl font-bold tracking-tighter uppercase">Club Focus</h2>
            <div className="hidden md:flex gap-2">
              <span className="text-xs uppercase tracking-widest text-primary font-bold">Technology</span>
              <span className="text-xs uppercase tracking-widest text-muted-foreground font-bold">Academic</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {projects.map((project, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`group cursor-pointer ${i % 2 !== 0 ? "md:mt-24" : ""}`}
              >
                <div className="relative overflow-hidden rounded-xl aspect-[4/3] md:aspect-[3/4] lg:aspect-square mb-6">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                  <motion.img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute top-4 right-4 z-20 w-12 h-12 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                    <ArrowUpRight className="text-white" />
                  </div>
                </div>

                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-display text-2xl font-semibold mb-2">{project.title}</h3>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span key={tag} className="text-xs border border-white/20 px-3 py-1 rounded-full text-muted-foreground">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <span className="text-sm font-mono text-muted-foreground">{project.year}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 px-6 z-10 relative bg-accent/20 border-y border-white/5">
        <div className="max-w-7xl mx-auto">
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

      <section className="py-32 px-6 z-10 relative">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tighter uppercase mb-12">Application details</h2>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <FAQItem key={i} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-32 px-6 z-10 relative bg-black border-t border-white/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="font-display text-5xl md:text-7xl font-bold tracking-tighter uppercase mb-8">
              Join the<br />
              <span className="text-primary">2025-2026 list.</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-12 max-w-md">
              Open to all students, including beginners. No required financial responsibility to participate.
            </p>

            <div className="space-y-6 text-muted-foreground font-mono text-sm">
              <a
                href="mailto:teddy.aaron@greenwichschools.org"
                className="flex items-center gap-4 hover:text-primary transition-colors"
              >
                <Mail size={16} /> teddy.aaron@greenwichschools.org
              </a>
              <a
                href="mailto:jwendell@brunswickschool.org"
                className="flex items-center gap-4 hover:text-primary transition-colors"
              >
                <Mail size={16} /> jwendell@brunswickschool.org
              </a>
              <p className="pt-4">Founding members: Teddy Aaron and Jack Wendell.</p>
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
                        <FormLabel className="text-xs uppercase tracking-wider text-muted-foreground">Name</FormLabel>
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
                        <FormLabel className="text-xs uppercase tracking-wider text-muted-foreground">School Email</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="name@greenwichschools.org"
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
                        <FormLabel className="text-xs uppercase tracking-wider text-muted-foreground">Grade (Optional)</FormLabel>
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
                        <FormLabel className="text-xs uppercase tracking-wider text-muted-foreground">Coding Experience (Optional)</FormLabel>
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
                      <FormLabel className="text-xs uppercase tracking-wider text-muted-foreground">Why are you interested?</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Tell us what competitions or topics you want to train for..."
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
                  className="group w-full py-4 bg-white text-black font-bold uppercase tracking-widest hover:bg-primary hover:text-black transition-colors duration-300 flex items-center justify-center gap-3 mt-8"
                >
                  Submit Interest
                  <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                </button>
              </form>
            </Form>
          </div>
        </div>
      </section>

      <footer className="py-8 px-6 text-center border-t border-white/5 bg-black">
        <p className="text-muted-foreground text-sm font-mono">
          &copy; {new Date().getFullYear()} Greenwich Competitive CS Team. Founding members: Teddy Aaron and Jack Wendell.
        </p>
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
