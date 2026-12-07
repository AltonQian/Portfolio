import Image from "next/image";
import AnimateOnScroll from "./AnimateOnScroll";

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <AnimateOnScroll>
          <h2 className="text-3xl font-bold text-foreground mb-2 font-chakra-petch">
            {/* <span className="text-accent font-mono text-xl mr-2">01.</span> */}
            About Me
          </h2>
          <div className="h-px bg-card-border mb-12 max-w-md" />
        </AnimateOnScroll>

        <div className="grid md:grid-cols-[3fr_2fr] gap-12 items-start">
          <AnimateOnScroll>
            <div className="space-y-4 text-muted leading-relaxed">
              <p>
                I&apos;m Alton, a third-year Computer Science major at{" "}
                <span className="text-accent font-medium">UC San Diego</span> with a 3.92
                GPA. I recently completed a full-stack software engineering
                internship at{" "}
                <span className="text-accent font-medium">Garmin</span>, where I worked on
                the Marines team building real-time C++ UI components for marine
                chart-plotters.
              </p>
              <p>
                I love to build. I love exploring my creativity and create what my imagination desires. From highschool 
                when I first started coding, I built a simple game that showed me how much creativity and logic goes into 
                making software, even simple ones. I continued down this rabbit hole and found strong interest in just how much I can build in software.
                Today, I&apos;m constantly
                thinking of projects to build to solve problems that I and those around me encounter every day. 
                I&apos;m also always trying to stay up to date with the latest technologies 
                and trends in the software engineering world because I believe that staying up to date is crucial to building more advanced
                software to solve more complex problems.
              </p>
              <p>
                That's why my current interests lie at the intersection of{" "}
                <span className="text-accent font-medium">AI/ML engineering</span> and
                practical software development. I&apos;m particularly drawn to
                building tools that leverage large language models, computer
                vision, and intelligent automation to solve real-world problems.
              </p>
              <p>
                Outside of my internship experience, I&apos;ve served as a Data
                Structures &amp; Algorithms grader and an Undergraduate Learning
                Assistant, where I helped hundreds of students master C++,
                object-oriented design, and DevOps workflows.
              </p>
            </div>
          </AnimateOnScroll>

          {/* Profile picture */}
          <AnimateOnScroll>
            <div className="relative group mx-auto md:mx-0 w-64 sm:w-72">
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-lg overflow-hidden border-2 border-card-border group-hover:border-accent transition-colors duration-300 bg-card-bg">
                <Image
                  src="/IMG_3255.PNG"
                  alt="Alton Qian"
                  fill
                  sizes="(max-width: 640px) 256px, 288px"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  priority
                />
                {/* Subtle dark overlay that lifts on hover for interactive polish */}
                <div className="absolute inset-0 bg-black/15 group-hover:bg-transparent transition-colors duration-300 pointer-events-none" />
              </div>
              {/* Decorative border offset */}
              {/* <div className="absolute -bottom-3 -right-3 w-64 h-64 sm:w-72 sm:h-72 rounded-lg border-2 border-accent -z-10 group-hover:translate-x-1 group-hover:translate-y-1 transition-transform duration-300 shadow-[0_0_15px_rgba(163,230,53,0.3)]" /> */}
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
