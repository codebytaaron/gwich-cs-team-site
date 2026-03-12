import { motion, useScroll, useTransform, useSpring, useMouse } from "framer-motion";
import { ArrowUpRight, Plus, X, ArrowRight, Mail } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

// Import generated images
import thumb1 from "../assets/thumb1.png";
import thumb2 from "../assets/thumb2.png";
import thumb3 from "../assets/thumb3.png";
import thumb4 from "../assets/thumb4.png";

const projects = [
  {
    title: "Quantum Finance",
    tags: ["Design", "Framer", "3D"],
    year: "2023",
    image: thumb1
  },
  {
    title: "Aura Architecture",
    tags: ["Web Design", "Development"],
    year: "2023",
    image: thumb2
  },
  {
    title: "Nexus Editorials",
    tags: ["Typography", "Layout"],
    year: "2024",
    image: thumb3
  },
  {
    title: "Ozone Web3",
    tags: ["UI/UX", "WebGL"],
    year: "2024",
    image: thumb4
  }
];

const faqs = [
  {
    question: "How fast do you actually design?",
    answer: "Our typical turnaround for a complete landing page design is 3-5 days. Full websites take 2-4 weeks depending on complexity."
  },
  {
    question: "What is your pricing structure?",
    answer: "We work on a fixed-price basis per project, ensuring no hidden costs. Smaller landing pages start around $3k, with full custom web apps scaling up from there."
  },
  {
    question: "Do you also do the development?",
    answer: "Yes, we are a full-stack design and development studio. We typically build in React, Next.js, or Framer depending on your specific needs."
  },
  {
    question: "What do you need to get started?",
    answer: "We need a clear brief, your brand assets (if any), and an understanding of your target audience and goals. We'll guide you through the briefing process."
  }
];

const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email is required"),
  website: z.string().optional(),
  messenger: z.string().optional(),
  request: z.string().min(10, "Please provide more details about your request")
});

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [cursorVariant, setCursorVariant] = useState('default');
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize mouse coordinates between -1 and 1
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1
      });
      
      // Actual pixel coordinates for custom cursor
      setCursorPos({
        x: e.clientX,
        y: e.clientY
      });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('a') || target.closest('button')) {
        setCursorVariant('hover');
      } else if (target.closest('.group.cursor-pointer')) {
        setCursorVariant('project');
      } else {
        setCursorVariant('default');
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
      website: "",
      messenger: "",
      request: ""
    }
  });

  function onSubmit(data: z.infer<typeof contactSchema>) {
    console.log(data);
    // Mock submission
    form.reset();
  }

  // Smooth scroll progress
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  
  // Parallax values for floating elements based on mouse
  const floatX1 = useTransform(smoothProgress, [0, 1], [0, 0]); // Keep base 0, animate via style later
  
  return (
    <div ref={containerRef} className="bg-background text-foreground min-h-screen font-sans selection:bg-primary selection:text-black overflow-hidden relative">
      
      {/* Custom Cursor */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[100] flex items-center justify-center mix-blend-difference hidden md:flex"
        animate={{
          x: cursorPos.x - 16,
          y: cursorPos.y - 16,
          width: cursorVariant === 'project' ? 80 : cursorVariant === 'hover' ? 48 : 32,
          height: cursorVariant === 'project' ? 80 : cursorVariant === 'hover' ? 48 : 32,
          x: cursorVariant === 'project' ? cursorPos.x - 40 : cursorVariant === 'hover' ? cursorPos.x - 24 : cursorPos.x - 16,
          y: cursorVariant === 'project' ? cursorPos.y - 40 : cursorVariant === 'hover' ? cursorPos.y - 24 : cursorPos.y - 16,
        }}
        transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.5 }}
      >
        <motion.div 
          className="absolute inset-0 rounded-full border border-white flex items-center justify-center bg-transparent backdrop-blur-sm"
          animate={{
            backgroundColor: cursorVariant === 'project' ? 'rgba(255,255,255,1)' : cursorVariant === 'hover' ? 'rgba(255,255,255,0.1)' : 'transparent',
            borderColor: cursorVariant === 'project' ? 'transparent' : 'rgba(255,255,255,0.5)',
          }}
        >
          {cursorVariant === 'project' && (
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

      <motion.div
        className="fixed top-0 left-0 w-2 h-2 bg-white rounded-full pointer-events-none z-[100] mix-blend-difference hidden md:block"
        animate={{
          x: cursorPos.x - 4,
          y: cursorPos.y - 4,
          opacity: cursorVariant === 'project' || cursorVariant === 'hover' ? 0 : 1
        }}
        transition={{ type: "spring", stiffness: 500, damping: 28, mass: 0.1 }}
      />

      {/* Background Effects */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-[0.03] bg-grid-pattern"></div>
      <div 
        className="fixed top-0 left-0 w-[800px] h-[800px] rounded-full bg-primary/10 blur-[120px] z-0 pointer-events-none transition-transform duration-1000 ease-out"
        style={{
          transform: `translate(calc(${mousePosition.x * 20}vw - 50%), calc(${mousePosition.y * 20}vh - 50%))`
        }}
      />

      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 p-6 flex justify-between items-center mix-blend-difference">
        <div className="font-display font-bold text-xl tracking-tighter">STUDIO™</div>
        <a href="#contact" className="group flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors">
          Get in touch 
          <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-primary group-hover:text-black transition-colors">
            <ArrowUpRight size={16} className="group-hover:rotate-45 transition-transform duration-300" />
          </div>
        </a>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 pb-32 z-10">
        <div className="max-w-7xl mx-auto px-6 relative w-full h-full flex flex-col items-center justify-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-center z-20 relative"
          >
            <h1 className="font-display text-[12vw] md:text-[140px] leading-[0.8] font-bold tracking-tighter uppercase whitespace-nowrap">
              We Design
              <br />
              <span className="text-outline hover:text-primary transition-colors duration-500">Fast.</span>
            </h1>
            <p className="mt-8 text-lg md:text-2xl text-muted-foreground max-w-xl mx-auto font-light">
              Premium web studio delivering high-quality, high-converting digital experiences at warp speed.
            </p>
          </motion.div>

          {/* Floating Orbiting Thumbnails */}
          <div className="absolute inset-0 z-10 pointer-events-none perspective-1000">
            {/* Top Left */}
            <motion.div 
              className="absolute top-[15%] left-[10%] w-48 md:w-64 aspect-video rounded-xl overflow-hidden shadow-2xl border border-white/10"
              style={{
                x: mousePosition.x * -40,
                y: mousePosition.y * -40,
                rotateX: mousePosition.y * 10,
                rotateY: mousePosition.x * 10,
              }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
            >
              <img src={thumb1} alt="Project" className="w-full h-full object-cover" />
            </motion.div>
            
            {/* Bottom Right */}
            <motion.div 
              className="absolute bottom-[10%] right-[5%] w-56 md:w-72 aspect-video rounded-xl overflow-hidden shadow-2xl border border-white/10"
              style={{
                x: mousePosition.x * 60,
                y: mousePosition.y * 60,
                rotateX: mousePosition.y * -15,
                rotateY: mousePosition.x * -15,
              }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
            >
              <img src={thumb2} alt="Project" className="w-full h-full object-cover" />
            </motion.div>

            {/* Top Right */}
            <motion.div 
              className="absolute top-[25%] right-[15%] w-40 md:w-56 aspect-[3/4] rounded-xl overflow-hidden shadow-2xl border border-white/10 hidden md:block"
              style={{
                x: mousePosition.x * 30,
                y: mousePosition.y * -50,
                rotateX: mousePosition.y * 5,
                rotateY: mousePosition.x * -20,
              }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
            >
              <img src={thumb3} alt="Project" className="w-full h-full object-cover" />
            </motion.div>
          </div>
          
        </div>
      </section>

      {/* Projects Grid Section */}
      <section className="py-32 px-6 z-10 relative bg-background/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-16">
            <h2 className="font-display text-5xl md:text-7xl font-bold tracking-tighter uppercase">Recent<br/>Work</h2>
            <div className="hidden md:flex gap-2">
              <span className="text-xs uppercase tracking-widest text-primary font-bold">Selected</span>
              <span className="text-xs uppercase tracking-widest text-muted-foreground font-bold">2023-2024</span>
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
                className={`group cursor-pointer ${i % 2 !== 0 ? 'md:mt-24' : ''}`}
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
                      {project.tags.map(tag => (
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

      {/* Process Section */}
      <section className="py-32 px-6 z-10 relative bg-accent/20 border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display text-5xl md:text-7xl font-bold tracking-tighter uppercase mb-20 text-center">How we work</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-[24px] left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            
            {[
              { num: "01", title: "Briefing", desc: "We align on your vision, goals, and aesthetic preferences. Fast, no-nonsense discovery." },
              { num: "02", title: "Design & Dev", desc: "Parallel tracks. We design in browser when possible, bringing ideas to life immediately." },
              { num: "03", title: "Launch", desc: "Rigorous testing, optimized performance, and a smooth handoff. You're ready to scale." }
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

      {/* FAQ Section */}
      <section className="py-32 px-6 z-10 relative">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tighter uppercase mb-12">Details</h2>
          
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <FAQItem key={i} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6 z-10 relative bg-black border-t border-white/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <div>
            <h2 className="font-display text-5xl md:text-7xl font-bold tracking-tighter uppercase mb-8">
              Let's build<br/><span className="text-primary">together.</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-12 max-w-md">
              Ready to elevate your digital presence? Drop us a line and we'll get back to you within 24 hours.
            </p>
            
            <div className="space-y-6 text-muted-foreground font-mono text-sm">
              <a href="mailto:hello@studio.com" className="flex items-center gap-4 hover:text-primary transition-colors">
                <Mail size={16} /> hello@studio.com
              </a>
              <div className="flex gap-6 pt-8">
                <a href="#" className="hover:text-white transition-colors">Instagram</a>
                <a href="#" className="hover:text-white transition-colors">Dribbble</a>
                <a href="#" className="hover:text-white transition-colors">WhatsApp</a>
              </div>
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
                            placeholder="John Doe" 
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
                        <FormLabel className="text-xs uppercase tracking-wider text-muted-foreground">Email</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="john@example.com" 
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
                    name="website"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs uppercase tracking-wider text-muted-foreground">Website (Optional)</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="yourdomain.com" 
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
                    name="messenger"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs uppercase tracking-wider text-muted-foreground">Telegram / WhatsApp</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="+1 234 567 8900" 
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
                      <FormLabel className="text-xs uppercase tracking-wider text-muted-foreground">Project Details</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Tell us about your goals, timeline, and budget..." 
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
                  Send Request
                  <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                </button>
              </form>
            </Form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 text-center border-t border-white/5 bg-black">
        <p className="text-muted-foreground text-sm font-mono">&copy; {new Date().getFullYear()} STUDIO™. All rights reserved.</p>
      </footer>
    </div>
  );
}

// Custom FAQ Accordion Component to ensure specific animation
function FAQItem({ question, answer }: { question: string, answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-white/10 overflow-hidden">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex justify-between items-center text-left group"
      >
        <h3 className="font-display text-xl md:text-2xl group-hover:text-primary transition-colors">{question}</h3>
        <div className="relative w-8 h-8 flex items-center justify-center rounded-full border border-white/20 group-hover:border-primary transition-colors flex-shrink-0 ml-4">
          <motion.div
            initial={false}
            animate={{ rotate: isOpen ? 90 : 0, opacity: isOpen ? 0 : 1 }}
            className="absolute"
          >
            <Plus size={16} />
          </motion.div>
          <motion.div
            initial={false}
            animate={{ rotate: isOpen ? 0 : -90, opacity: isOpen ? 1 : 0 }}
            className="absolute"
          >
            <X size={16} className="text-primary" />
          </motion.div>
        </div>
      </button>
      
      <motion.div
        initial={false}
        animate={{ 
          height: isOpen ? "auto" : 0,
          opacity: isOpen ? 1 : 0,
          marginBottom: isOpen ? 24 : 0
        }}
        className="overflow-hidden"
      >
        <p className="text-muted-foreground font-light leading-relaxed pr-12">
          {answer}
        </p>
      </motion.div>
    </div>
  );
}