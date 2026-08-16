import { motion } from "framer-motion";
import { fadeUp, defaultTransition } from "../lib/motion";
import { site } from "../data/site";

const socialLinks = [
  { label: "Email", href: "mailto:Zohaibghous2004@hotmail.com" },
  { label: "GitHub", href: "https://github.com/Zohaib-software", external: true },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/zohaib-ghous/", external: true },
  { label: "CV", href: site.cv, external: true },
];

function Footer() {
  const year = new Date().getFullYear();

  return (
    <motion.footer
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeUp}
      transition={defaultTransition}
      className="mt-auto border-t border-border/60 bg-surface"
    >
      <div className="section-container !py-10">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="text-center md:text-left">
            <p className="font-medium text-heading">Zohaib Ghous</p>
            <p className="mt-1 text-sm text-text-muted">Junior Software Engineer</p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            {socialLinks.map(({ label, href, external }) => (
              <a
                key={label}
                href={href}
                {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                className="text-sm text-text-muted transition-colors hover:text-accent-light"
              >
                {label}
              </a>
            ))}
          </div>
        </div>

        <p className="mt-8 text-center text-xs text-text-muted">
          © {year} Zohaib Ghous. All rights reserved.
        </p>
      </div>
    </motion.footer>
  );
}

export default Footer;
