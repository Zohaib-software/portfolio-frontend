function TechBadge({ label }) {
  return (
    <span className="inline-flex items-center rounded-full border border-border bg-surface-elevated px-2.5 py-1 text-xs font-medium text-text">
      {label}
    </span>
  );
}

export default TechBadge;
