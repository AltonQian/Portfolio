import AnimateOnScroll from "./AnimateOnScroll";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center px-6 pt-16"
    >
      {/* Central hero aura halo */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] sm:w-[650px] h-[350px] sm:h-[450px] rounded-full blur-[110px] -z-10"
        style={{
          background:
            "radial-gradient(circle, rgba(163, 230, 53, 0.18) 0%, rgba(132, 204, 22, 0.08) 50%, transparent 75%)",
        }}
      />

      <div className="relative max-w-3xl text-center">
        <AnimateOnScroll>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5  text-accent font-mono text-xs mb-6 ">
            <span className="w-2 h-2 rounded-full bg-accent animate-ping" />
            <span>Seeking Summer 2027 SWE Internships</span>
          </div>
        </AnimateOnScroll>

        <AnimateOnScroll>
          <h1 className="font-playfair text-5xl sm:text-7xl md:text-8xl font-bold text-foreground mb-4 tracking-tight drop-shadow-[0_0_35px_rgba(163,230,53,0.25)]">
            Alton Qian
          </h1>
        </AnimateOnScroll>

        <AnimateOnScroll>
          <h2 className="text-2xl sm:text-4xl font-semibold text-muted mb-2">
            Prev SWE Intern @{"Garmin"}
          </h2>
          <p className="text-lg sm:text-xl font-mono text-accent font-medium mb-6">
            3x Hackathon Winner
          </p>
        </AnimateOnScroll>

        <AnimateOnScroll>
          <p className="text-muted text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            Third-year Computer Science major at UC San Diego with full-stack
            internship experience. Interested in building impactful software
            and exploring AI/ML engineering.
          </p>
        </AnimateOnScroll>

        <AnimateOnScroll>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="#projects"
              className="px-6 py-3 rounded-md bg-accent text-black font-semibold hover:bg-accent-hover hover:shadow-[0_0_20px_rgba(163,230,53,0.5)] transition-all duration-300"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="px-6 py-3 rounded-md border border-accent/60 text-accent font-medium hover:bg-accent/10 hover:border-accent hover:shadow-[0_0_15px_rgba(163,230,53,0.25)] transition-all duration-300"
            >
              Get In Touch
            </a>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
