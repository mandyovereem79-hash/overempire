type KickerProps = {
  children: React.ReactNode;
  className?: string;
};

/** Marginal section marker — not a SaaS eyebrow label */
export function Kicker({ children, className = "" }: KickerProps) {
  return <p className={`text-kicker ${className}`}>{children}</p>;
}
