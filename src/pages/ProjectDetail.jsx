import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "../data/projects";
import { fadeUp, staggerContainer, defaultTransition } from "../lib/motion";
import TechBadge from "../components/TechBadge";
import VideoModal from "../components/VideoModal";
import { resolveDemoVideo } from "../lib/video";

function DetailSection({ title, items }) {
  if (!items?.length) return null;

  return (
    <motion.section
      variants={fadeUp}
      transition={defaultTransition}
      className="rounded-2xl border border-border bg-surface p-6 md:p-8"
    >
      <h2 className="text-lg font-semibold text-heading md:text-xl">{title}</h2>
      <ul className="mt-4 space-y-3">
        {items.map((point, i) => (
          <li key={i} className="flex gap-3 text-sm leading-relaxed text-text">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
            {point}
          </li>
        ))}
      </ul>
    </motion.section>
  );
}

function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  if (!project) {
    return (
      <div className="section-container text-center">
        <h1 className="text-2xl font-semibold text-heading">Project not found</h1>
        <Link to="/projects" className="mt-4 inline-block text-sm text-accent-light hover:text-accent">
          ← Back to projects
        </Link>
      </div>
    );
  }

  const demoVideo = resolveDemoVideo(project.demoVideoId);

  const hasLinks =
    project.github?.length > 0 || project.demo || demoVideo;
  const futureSections = [
    { title: "Future Improvements", items: project.futureFeatures },
    { title: "Future Challenges", items: project.futureChallenges },
    { title: "Future Learnings", items: project.futureLearnings },
  ].filter((s) => s.items?.length > 0);

  return (
    <article className="section-container">
      <Link
        to="/projects"
        className="inline-flex items-center gap-1 text-sm text-text-muted transition-colors hover:text-accent-light"
      >
        ← Back to projects
      </Link>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className="mt-8"
      >
        <motion.div variants={fadeUp} transition={defaultTransition}>
          {project.image ? (
            <div
              className={`flex aspect-video items-center justify-center overflow-hidden rounded-2xl border border-border${
                project.imageBg ? "" : " bg-surface-elevated p-8 md:p-12"
              }`}
              style={project.imageBg ? { backgroundColor: project.imageBg } : undefined}
            >
              <img
                src={`/images/${project.image}`}
                alt={project.title}
                className={
                  project.imageBg
                    ? "h-full w-full object-contain"
                    : "max-h-full max-w-full object-contain"
                }
              />
            </div>
          ) : (
            <div className="flex aspect-video items-center justify-center rounded-2xl border border-border bg-linear-to-br from-accent-muted to-surface-elevated">
              <span className="text-6xl font-bold text-accent/20">
                {project.title.charAt(0)}
              </span>
            </div>
          )}
        </motion.div>

        <motion.header
          variants={fadeUp}
          transition={defaultTransition}
          className="mt-8 max-w-3xl"
        >
          <h1 className="text-3xl font-semibold tracking-tight text-heading md:text-4xl">
            {project.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-text-muted">
            {project.summary}
          </p>
        </motion.header>

        {hasLinks && (
          <motion.div
            variants={fadeUp}
            transition={defaultTransition}
            className="mt-6 flex flex-wrap gap-3"
          >
            {demoVideo && (
              <button
                type="button"
                onClick={() => setIsVideoOpen(true)}
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-light"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
                Watch Demo
              </button>
            )}
            {project.github?.map((repo) => (
              <a
                key={repo.url}
                href={repo.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center rounded-lg border border-border bg-surface-elevated px-4 py-2 text-sm font-medium text-heading transition-colors hover:border-accent/40 hover:text-accent-light"
              >
                {repo.label.includes("GitHub") ? `${repo.label} ↗` : `${repo.label} GitHub ↗`}
              </a>
            ))}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-light"
              >
                Live Demo ↗
              </a>
            )}
          </motion.div>
        )}

        <motion.div
          variants={fadeUp}
          transition={defaultTransition}
          className="mt-8"
        >
          <h2 className="text-sm font-medium uppercase tracking-widest text-accent-light">
            Tech Stack
          </h2>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <TechBadge key={tech} label={tech} />
            ))}
          </div>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="mt-12 grid gap-6"
        >
          <DetailSection title="Highlights" items={project.highlights} />
          <div className="grid gap-6 md:grid-cols-2">
            <DetailSection title="Key Features" items={project.features} />
            <DetailSection title="Challenges" items={project.challenges} />
          </div>
          <DetailSection title="What I Learned" items={project.learnings} />

          {futureSections.length > 0 && (
            <div className="grid gap-6 md:grid-cols-2">
              {futureSections.map((section) => (
                <DetailSection key={section.title} title={section.title} items={section.items} />
              ))}
            </div>
          )}

          {project.documents?.length > 0 && (
            <motion.section
              variants={fadeUp}
              transition={defaultTransition}
              className="rounded-2xl border border-border bg-surface p-6 md:p-8"
            >
              <h2 className="text-lg font-semibold text-heading md:text-xl">Documents</h2>
              <ul className="mt-4 space-y-2">
                {project.documents.map((doc) => (
                  <li key={doc.file}>
                    <a
                      href={`/documents/${doc.file}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm text-accent-light transition-colors hover:text-accent"
                    >
                      {doc.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </motion.section>
          )}
        </motion.div>
      </motion.div>

      <AnimatePresence>
        {isVideoOpen && demoVideo && (
          <VideoModal
            embedSrc={demoVideo.embedSrc}
            onClose={() => setIsVideoOpen(false)}
          />
        )}
      </AnimatePresence>
    </article>
  );
}

export default ProjectDetail;
