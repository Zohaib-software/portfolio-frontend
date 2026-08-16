import { useMemo } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Particles, { ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { staggerContainer, fadeUp, defaultTransition } from "../lib/motion";
import { site } from "../data/site";

/** Soft lavender — lighter and more desaturated than accent (#aa3bff) / accent-light (#c084fc) */
const PARTICLE_LAVENDER = "#c9b8e0";

const heroParticleOptions = {
  fullScreen: { enable: false },
  background: { color: { value: "transparent" } },
  fpsLimit: 60,
  detectRetina: true,
  particles: {
    number: {
      value: 50,
      density: {
        enable: true,
        width: 1100,
        height: 700,
      },
    },
    color: { value: PARTICLE_LAVENDER },
    opacity: {
      value: { min: 0.3, max: 0.4 },
    },
    size: {
      value: { min: 1, max: 2 },
    },
    move: {
      enable: true,
      speed: 0.5,
      direction: "none",
      random: true,
      straight: false,
      outModes: {
        default: "bounce",
      },
    },
    links: {
      enable: true,
      distance: 135,
      color: PARTICLE_LAVENDER,
      opacity: 0.17,
      width: 1,
    },
  },
  interactivity: {
    detectsOn: "parent",
    events: {
      onHover: {
        enable: true,
        mode: "grab",
      },
    },
    modes: {
      grab: {
        distance: 115,
        links: {
          opacity: 0.34,
          blink: false,
        },
      },
    },
  },
};

const particlesInit = async (engine) => {
  await loadSlim(engine);
};

function HeroParticles() {
  return (
    <Particles
      id="hero-particles"
      className="h-full w-full"
      style={{ width: "100%", height: "100%" }}
      options={heroParticleOptions}
    />
  );
}

function HeroContent() {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={staggerContainer}
      className="relative mx-auto max-w-3xl text-center"
    >
      <motion.p
        variants={fadeUp}
        transition={defaultTransition}
        className="mb-4 text-sm font-medium uppercase tracking-widest text-accent-light"
      >
        {site.role}
      </motion.p>

      <motion.h1
        variants={fadeUp}
        transition={defaultTransition}
        className="text-4xl font-semibold leading-tight tracking-tight text-heading md:text-6xl"
      >
        Software engineer working across{" "}
        <span className="text-gradient">web, cloud and mobile</span>
      </motion.h1>

      <motion.p
        variants={fadeUp}
        transition={defaultTransition}
        className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-text-muted md:text-lg"
      >
        I&apos;m {site.shortName}, a software engineering graduate from the
        University of Salford. I build full-stack apps, REST APIs and I try to
        write code that is tested, secure, and easy to maintain.
      </motion.p>

      <motion.div
        variants={fadeUp}
        transition={defaultTransition}
        className="mt-10 flex flex-wrap items-center justify-center gap-4"
      >
        <Link
          to="/projects"
          className="pointer-events-auto inline-flex items-center rounded-lg bg-accent px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-light"
        >
          View my work
        </Link>
        <a
          href={site.cv}
          target="_blank"
          rel="noreferrer"
          className="pointer-events-auto inline-flex items-center gap-2 rounded-lg border border-border px-6 py-3 text-sm font-medium text-heading transition-colors hover:border-accent/40 hover:bg-surface-elevated"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4"
            aria-hidden="true"
          >
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <path d="M14 2v6h6" />
            <path d="M12 18v-6" />
            <path d="M9 15l3 3 3-3" />
          </svg>
          Download CV
        </a>
      </motion.div>
    </motion.div>
  );
}

function Hero() {
  const init = useMemo(() => particlesInit, []);

  return (
    <section className="relative w-full overflow-x-hidden bg-bg">
      {/* Layer 2: purple radial glow (unchanged) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 z-0 h-96 w-96 -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
      />

      {/* Layer 3: particle network — full-bleed within hero; engine init scoped here only */}
      <div className="absolute inset-0 z-[1]">
        <ParticlesProvider init={init}>
          <HeroParticles />
        </ParticlesProvider>
      </div>

      {/* Layer 4: grid overlay above particles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] grid-bg"
      />

      {/* Layer 5: headline, body, buttons */}
      <div className="section-container pointer-events-none relative z-10 !pb-8 !pt-20 md:!pt-28">
        <HeroContent />
      </div>
    </section>
  );
}

export default Hero;
