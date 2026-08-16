import { motion } from "framer-motion";
import { fadeUp, staggerContainer, defaultTransition } from "../lib/motion";
import SectionHeading from "../components/SectionHeading";
import TechBadge from "../components/TechBadge";
import ProfilePhoto from "../components/ProfilePhoto";
import { site } from "../data/site";

const quickFacts = [
  { label: "Location", value: "Manchester, UK" },
  { label: "Education", value: "BSc Software Engineering, University of Salford" },
  { label: "Focus", value: "Full-stack, cloud, mobile, APIs" },
  { label: "Availability", value: "Open to opportunities" },
];

const skillGroups = [
  {
    title: "Frontend",
    skills: ["React", "JavaScript", "HTML/CSS", "Tailwind CSS", "Responsive Design"],
  },
  {
    title: "Backend & APIs",
    skills: ["Node.js", "Express", "PHP", "Symfony", "REST", "OAuth 2.0", "JWT"],
  },
  {
    title: "Cloud & DevOps",
    skills: ["AWS Amplify", "AWS Lambda", "Serverless", "MongoDB Atlas", "GitHub Actions", "CI/CD"],
  },
  {
    title: "Mobile",
    skills: ["Kotlin", "Android", "Swift", "UIKit", "SpriteKit", "CoreMotion"],
  },
  {
    title: "Practices",
    skills: ["TDD", "Agile/Scrum", "Git", "API Design", "Security", "GDPR"],
  },
];

const highlights = [
  "Built a cloud-based MERN forecasting platform deployed serverlessly on AWS with CI/CD and TDD.",
  "Designed a versioned REST API with OAuth 2.0, HTTP caching, rate limiting, and Swagger documentation.",
  "Developed Android and iOS educational games with custom game loops, sensors, and lifecycle-aware architecture.",
  "Happy working on my own or in a team, from sprint planning through to deployment and user testing.",
];

function About() {
  return (
    <div className="section-container">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className="overflow-hidden rounded-2xl border border-border bg-surface"
      >
        <div className="grid md:grid-cols-[minmax(220px,280px)_1fr]">
          <ProfilePhoto variant="card" />

          <motion.div
            variants={fadeUp}
            transition={defaultTransition}
            className="flex flex-col justify-center p-8 md:p-10"
          >
            <p className="text-sm font-medium uppercase tracking-widest text-accent-light">
              About
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-heading md:text-4xl">
              Hi, I&apos;m {site.shortName}
            </h1>
            <p className="mt-3 text-text-muted">
              {site.role} with experience in full-stack web development, cloud
              deployment, REST APIs, and mobile apps.
            </p>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-text md:text-base">
              <p>
                I recently finished my software engineering degree at the University
                of Salford. For my final-year project I built PredictIQ, a cloud-based
                financial forecasting platform for SMEs on the MERN stack, deployed on
                AWS and tested with pilot users.
              </p>
              <p>
                I have also worked on REST APIs in PHP and Symfony, Android apps in
                Kotlin, and iOS games in Swift and SpriteKit. I try to write code that
                is well structured, tested, and straightforward for other developers
                to pick up.
              </p>
              <p>
                I am currently looking for junior software engineer roles where I can
                keep learning and contribute to a team.
              </p>
            </div>
          </motion.div>
        </div>

        <motion.dl
          variants={fadeUp}
          transition={defaultTransition}
          className="grid grid-cols-1 divide-y divide-border border-t border-border sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x"
        >
          {quickFacts.map(({ label, value }) => (
            <div key={label} className="px-6 py-5">
              <dt className="text-xs font-medium uppercase tracking-wider text-text-muted">
                {label}
              </dt>
              <dd className="mt-1 text-sm font-medium text-heading">{value}</dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>

      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        transition={defaultTransition}
        className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-border bg-surface p-6 sm:flex-row sm:items-center md:p-8"
      >
        <div>
          <h2 className="text-lg font-semibold text-heading">Curriculum Vitae</h2>
          <p className="mt-1 text-sm text-text-muted">
            A PDF of my education, experience and projects.
          </p>
        </div>
        <a
          href={site.cv}
          target="_blank"
          rel="noreferrer"
          className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-light"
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
      </motion.section>

      <section className="mt-16 md:mt-20">
        <SectionHeading eyebrow="Highlights" title="Background" />
        <motion.ul
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="divide-y divide-border rounded-2xl border border-border bg-surface"
        >
          {highlights.map((item) => (
            <motion.li
              key={item}
              variants={fadeUp}
              transition={defaultTransition}
              className="flex gap-4 px-6 py-5 text-sm leading-relaxed text-text md:text-base"
            >
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
              {item}
            </motion.li>
          ))}
        </motion.ul>
      </section>

      <section className="mt-16 md:mt-20">
        <SectionHeading eyebrow="Toolkit" title="Skills & technologies" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => (
            <motion.div
              key={group.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ ...defaultTransition, delay: index * 0.05 }}
              className="rounded-2xl border border-border bg-surface p-5"
            >
              <h3 className="font-medium text-heading">{group.title}</h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {group.skills.map((skill) => (
                  <TechBadge key={skill} label={skill} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default About;
