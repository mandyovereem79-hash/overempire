import Link from "next/link";

type TextLinkProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
  arrow?: boolean;
};

export function TextLink({
  href,
  children,
  className = "",
  arrow = true,
}: TextLinkProps) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-baseline gap-2 text-[0.9375rem] text-cream transition-colors hover:text-bronze ${className}`}
    >
      <span className="border-b border-cream/30 pb-px group-hover:border-bronze">
        {children}
      </span>
      {arrow && (
        <span
          aria-hidden
          className="text-cream-faint transition-transform group-hover:translate-x-0.5 group-hover:text-bronze"
        >
          →
        </span>
      )}
    </Link>
  );
}
