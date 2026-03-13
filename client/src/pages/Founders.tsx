import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

type MedalDrop = {
  id: number;
  left: number;
  duration: number;
  delay: number;
  size: number;
  rotate: number;
};

export default function Founders() {
  const [medalDrops, setMedalDrops] = useState<MedalDrop[]>([]);
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [cursorVariant, setCursorVariant] = useState("default");
  const prefersReducedMotion = useReducedMotion();

  const founders = useMemo(
    () => [
      {
        name: "Teddy Aaron",
        role: "Founder",
        year: "2027",
        linkedin: "https://www.linkedin.com/in/teddyaaronoffical/",
        bio: "Hi, I'm Teddy. I started Greenwich CS Team with my best friend Jack, designed this site, and help lead club strategy, technical direction, and project execution.",
      },
      {
        name: "Jack Wendell",
        role: "Founder",
        year: "2027",
        linkedin: "https://www.linkedin.com/in/jack-wendell-b865222b0/",
        bio: "I'm Jack. I co-created the founding idea for the team and help shape competition prep, problem-solving culture, and long-term growth for our members.",
      },
    ],
    [],
  );

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    const medals = Array.from({ length: 34 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      duration: 2 + Math.random() * 1.8,
      delay: Math.random() * 0.7,
      size: 16 + Math.random() * 18,
      rotate: (Math.random() - 0.5) * 220,
    }));
    setMedalDrops(medals);

    const t = window.setTimeout(() => setMedalDrops([]), 4300);
    return () => window.clearTimeout(t);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("a") || target.closest("button")) {
        setCursorVariant("hover");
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

  function goToContactSection() {
    sessionStorage.setItem("gwcst-scroll-target", "contact");
    window.location.href = "/#contact";
  }

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden">
      {!prefersReducedMotion && (
        <motion.div
          className="fixed top-0 left-0 pointer-events-none z-[140] flex items-center justify-center mix-blend-difference hidden md:flex"
          animate={{
            width: cursorVariant === "hover" ? 48 : 30,
            height: cursorVariant === "hover" ? 48 : 30,
            x: cursorVariant === "hover" ? cursorPos.x - 24 : cursorPos.x - 15,
            y: cursorVariant === "hover" ? cursorPos.y - 24 : cursorPos.y - 15,
          }}
          transition={{ type: "spring", stiffness: 180, damping: 18, mass: 0.45 }}
        >
          <motion.div
            className="absolute inset-0 rounded-full border border-white"
            animate={{
              backgroundColor: cursorVariant === "hover" ? "rgba(255,255,255,0.08)" : "transparent",
              borderColor: "rgba(255,255,255,0.6)",
            }}
          />
        </motion.div>
      )}

      {!prefersReducedMotion && medalDrops.length > 0 && (
        <div className="fixed inset-0 pointer-events-none z-[120] overflow-hidden">
          {medalDrops.map((medal) => (
            <motion.div
              key={medal.id}
              initial={{ y: -80, opacity: 0, x: 0, rotate: 0 }}
              animate={{ y: "110vh", opacity: [0, 1, 1, 0.9], x: [0, -10, 12, -6, 0], rotate: medal.rotate }}
              transition={{ duration: medal.duration, delay: medal.delay, ease: "easeIn" }}
              style={{ left: `${medal.left}%`, fontSize: `${medal.size}px` }}
              className="absolute top-0 drop-shadow-[0_0_8px_rgba(255,210,85,0.65)]"
            >
              🏅
            </motion.div>
          ))}
        </div>
      )}

      <div className="fixed inset-0 z-0 pointer-events-none opacity-[0.03] bg-grid-pattern" />

      <nav className="relative z-20 max-w-6xl mx-auto px-6 pt-8 flex justify-between items-center">
        <a href="/" className="font-display font-bold tracking-tighter text-xl hover:text-primary transition-colors">
          GWCST
        </a>
        <button
          type="button"
          onClick={goToContactSection}
          className="text-sm uppercase tracking-wider text-muted-foreground hover:text-primary transition-colors"
        >
          Apply
        </button>
      </nav>

      <main className="relative z-10 max-w-6xl mx-auto px-4 md:px-6 py-14 md:py-24">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-14">
          <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tighter uppercase">
            Meet the <span className="text-primary">Founders</span>
          </h1>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Greenwich CS Team is student-led in Greenwich. Learn about the founders who launched and are building the team.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-stretch">
          {founders.map((founder, i) => (
            <motion.article
              key={founder.name}
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + i * 0.1 }}
              whileHover={prefersReducedMotion ? undefined : { y: -8, rotateX: -4, rotateY: i % 2 === 0 ? -3 : 3 }}
              className="rounded-3xl border border-white/10 bg-black/35 backdrop-blur-sm p-6 md:p-8 h-full perspective-1000"
            >
              <div className="flex justify-between items-start gap-3 mb-5 preserve-3d">
                <div>
                  <h2 className="font-display text-3xl tracking-tight">{founder.name}</h2>
                  <p className="text-primary uppercase text-xs tracking-widest mt-2">
                    {founder.role} • {founder.year}
                  </p>
                </div>
                <a
                  href={founder.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
                  aria-label={`${founder.name} LinkedIn`}
                >
                  <ArrowUpRight size={16} />
                </a>
              </div>

              <p className="text-muted-foreground leading-relaxed">{founder.bio}</p>
            </motion.article>
          ))}
        </div>

        <div className="mt-14 flex items-center justify-center">
          <button
            type="button"
            onClick={goToContactSection}
            className="group inline-flex items-center gap-2 px-7 py-3 bg-primary text-black font-bold uppercase tracking-wider rounded-full hover:brightness-110 transition"
          >
            Apply on Contact Page
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </main>
    </div>
  );
}
