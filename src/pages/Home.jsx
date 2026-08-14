import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { projects } from "../data/projects";
import { staggerContainer, fadeUp, defaultTransition } from "../lib/motion";
import ProjectCard from "../components/ProjectCard";
import SectionHeading from "../components/SectionHeading";
import TechBadge from "../components/TechBadge";
import Hero from "../components/Hero";
const skills = [
  "React", "Node.js", "TypeScript", "Python", "AWS", "MongoDB",
  "REST APIs", "Git", "CI/CD", "Kotlin", "Swift", "Testing",
];

const featured = projects.slice(0, 3);

function Home() {
  return (
    <>
      <Hero />
      <section className="section-container border-t border-border/60 !py-16">
        <SectionHeading
          eyebrow="Featured"
          title="Selected projects"
          description="Recent work from my degree and personal projects, including a cloud forecasting platform, a REST API, and mobile games."
          align="center"
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/projects"
            className="text-sm font-medium text-accent-light transition-colors hover:text-accent"
          >
            View all projects →
          </Link>
        </div>
      </section>

      <section className="section-container border-t border-border/60 !py-16">
        <SectionHeading
          eyebrow="Skills"
          title="Technologies I work with"
          description="Technologies I have used in university and personal projects."
          align="center"
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="flex flex-wrap justify-center gap-2"
        >
          {skills.map((skill) => (
            <motion.div key={skill} variants={fadeUp} transition={defaultTransition}>
              <TechBadge label={skill} />
            </motion.div>
          ))}
        </motion.div>
      </section>

      <section className="section-container border-t border-border/60 !py-16">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={defaultTransition}
          className="rounded-2xl border border-border bg-surface p-8 text-center md:p-12"
        >
          <h2 className="text-2xl font-semibold text-heading md:text-3xl">
            Get in touch
          </h2>
          <p className="mx-auto mt-3 max-w-md text-text-muted">
            I am looking for junior developer roles and internships. If you
            want to talk, send me a message.
          </p>
          <Link
            to="/contact"
            className="mt-6 inline-flex items-center rounded-lg bg-accent px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-light"
          >
            Get in touch
          </Link>
        </motion.div>
      </section>
    </>
  );
}

export default Home;
