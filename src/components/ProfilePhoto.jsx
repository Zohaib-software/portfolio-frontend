import { useState } from "react";
import { motion } from "framer-motion";
import { fadeUp, defaultTransition } from "../lib/motion";
import { site } from "../data/site";

const sizeClasses = {
  sm: "h-32 w-32",
  md: "h-48 w-48 md:h-56 md:w-56",
  lg: "h-56 w-56 md:h-72 md:w-72",
};

function ProfilePhoto({ size = "lg", variant = "default", className = "" }) {
  const [failed, setFailed] = useState(false);

  const frameClass =
    variant === "card"
      ? "relative w-full aspect-[4/5] md:aspect-auto md:h-full md:min-h-80"
      : `relative shrink-0 ${sizeClasses[size]}`;

  return (
    <motion.div
      variants={fadeUp}
      transition={defaultTransition}
      className={`${frameClass} ${className}`}
    >
      {variant === "default" && (
        <div
          aria-hidden="true"
          className="absolute -inset-px rounded-2xl bg-linear-to-br from-accent/50 via-accent/20 to-transparent"
        />
      )}
      <div
        className={`relative h-full w-full overflow-hidden bg-surface-elevated ${
          variant === "card"
            ? "md:rounded-none"
            : "rounded-2xl border border-border p-1"
        }`}
      >
        {!failed ? (
          <img
            src={site.profileImage}
            alt={site.name}
            className={`h-full w-full object-cover ${
              variant === "card" ? "" : "rounded-xl"
            }`}
            onError={() => setFailed(true)}
          />
        ) : (
          <div
            className={`flex h-full w-full items-center justify-center bg-linear-to-br from-accent-muted to-surface-elevated ${
              variant === "card" ? "" : "rounded-xl"
            }`}
          >
            <span className="text-4xl font-semibold text-accent/60 md:text-5xl">
              ZG
            </span>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default ProfilePhoto;
