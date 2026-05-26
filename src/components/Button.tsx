import Link from "next/link";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "outline";
  className?: string;
};

export function Button({
  href,
  children,
  variant = "solid",
  className = "",
}: ButtonProps) {
  const base =
    "inline-block text-[0.9375rem] font-medium transition-colors duration-200";

  const variants = {
    solid:
      "border border-cream/20 bg-cream/5 px-5 py-2.5 text-cream hover:border-bronze hover:bg-transparent hover:text-bronze",
    outline:
      "border-b border-cream/25 pb-1 text-cream hover:border-bronze hover:text-bronze bg-transparent px-0",
  };

  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </Link>
  );
}
