import { motion } from "framer-motion";
import { pageTransition, defaultTransition } from "../lib/motion";

function PageTransition({ children, className = "" }) {
  return (
    <motion.div
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageTransition}
      transition={defaultTransition}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default PageTransition;
