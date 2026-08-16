import { motion } from "framer-motion";
import { fadeUp, staggerContainer, defaultTransition } from "../lib/motion";
import SectionHeading from "../components/SectionHeading";
import { site } from "../data/site";

const contactMethods = [
  {
    label: "Email",
    value: "Zohaibghous2004@hotmail.com",
    href: "mailto:Zohaibghous2004@hotmail.com",
    description: "Good for job enquiries and general questions.",
  },
  {
    label: "Phone",
    value: "07517 470021",
    href: "tel:07517470021",
    description: "Call me if you prefer to talk over the phone.",
  },
  {
    label: "GitHub",
    value: "Zohaib-software",
    href: "https://github.com/Zohaib-software",
    description: "My repos and project code.",
    external: true,
  },
  {
    label: "LinkedIn",
    value: "zohaib-ghous",
    href: "https://www.linkedin.com/in/zohaib-ghous/",
    description: "Work history and professional profile.",
    external: true,
  },
];

function Contact() {
  return (
    <div className="section-container">
      <SectionHeading
        eyebrow="Contact"
        title="Get in touch"
        description="If you are hiring or want to work together, send me a message."
        align="center"
      />

      <motion.div
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-2"
      >
        {contactMethods.map((method, index) => (
          <motion.a
            key={method.label}
            href={method.href}
            {...(method.external ? { target: "_blank", rel: "noreferrer" } : {})}
            variants={fadeUp}
            transition={{ ...defaultTransition, delay: index * 0.08 }}
            whileHover={{ y: -2 }}
            className="group rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent/40 hover:bg-surface-elevated"
          >
            <p className="text-xs font-medium uppercase tracking-widest text-accent-light">
              {method.label}
            </p>
            <p className="mt-2 font-medium text-heading transition-colors group-hover:text-accent-light">
              {method.value}
            </p>
            <p className="mt-2 text-sm text-text-muted">{method.description}</p>
          </motion.a>
        ))}
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        transition={defaultTransition}
        className="mx-auto mt-12 max-w-xl rounded-2xl border border-border bg-surface p-6 text-center"
      >
        <p className="text-sm leading-relaxed text-text-muted">
          Open to <span className="text-heading">junior software engineer</span> roles and
          graduate programmes. Based in Manchester. Happy with remote or hybrid work.
        </p>
        <a
          href={site.cv}
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-accent-light transition-colors hover:text-accent"
        >
          Download CV ↗
        </a>
      </motion.div>
    </div>
  );
}

export default Contact;
