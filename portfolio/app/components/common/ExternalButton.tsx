import { ReactNode } from "react";

type ExternalButtonProps = {
  href: string;
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
};

export default function ExternalButton({
  href,
  children,
  className,
  ariaLabel,
}: ExternalButtonProps) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} aria-label={ariaLabel}>
      {children}
    </a>
  );
}
