import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { fadeUp, defaultTransition } from "../lib/motion";
import TechBadge from "./TechBadge";

function ProjectCard({ project, index = 0 }) {
  return (
    <motion.article
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      variants={fadeUp}
      transition={{ ...defaultTransition, delay: index * 0.08 }}
      whileHover={{ y: -4 }}
      className="group"
    >
      <Link
        to={`/projects/${project.slug}`}
        className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-colors hover:border-accent/40 hover:bg-surface-elevated"
      >
        <div
          className={`relative flex aspect-video items-center justify-center overflow-hidden${
            project.imageBg ? "" : " bg-surface-elevated p-6"
          }`}
          style={project.imageBg ? { backgroundColor: project.imageBg } : undefined}
        >
          {project.image ? (
            <img
              src={`/images/${project.image}`}
              alt={project.title}
              className={`transition-transform duration-500 group-hover:scale-105 ${
                project.imageBg
                  ? "h-full w-full object-contain"
                  : "max-h-full max-w-full object-contain"
              }`}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-linear-to-br from-accent-muted to-surface-elevated">
              <span className="text-4xl font-bold text-accent/30">
                {project.title.charAt(0)}
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col p-5 md:p-6">
          <h3 className="text-lg font-semibold text-heading transition-colors group-hover:text-accent-light md:text-xl">
            {project.title}
          </h3>
          <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-text-muted">
            {project.summary}
          </p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.stack.slice(0, 4).map((tech) => (
              <TechBadge key={tech} label={tech} />
            ))}
            {project.stack.length > 4 && (
              <TechBadge label={`+${project.stack.length - 4}`} />
            )}
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

export default ProjectCard;
