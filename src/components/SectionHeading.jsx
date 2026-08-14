import { motion } from "framer-motion";
import { fadeUp, defaultTransition } from "../lib/motion";

function SectionHeading({ eyebrow, title, description, align = "left" }) {
  const alignClass =
    align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      variants={fadeUp}
      transition={defaultTransition}
      className={`mb-10 max-w-2xl ${alignClass}`}
    >
      {eyebrow && (
        <p className="mb-2 text-sm font-medium uppercase tracking-widest text-accent-light">
          {eyebrow}
        </p>
      )}
      <h2 className="text-2xl font-semibold tracking-tight text-heading md:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-text-muted">
          {description}
        </p>
      )}
    </motion.div>
  );
}

export default SectionHeading;
