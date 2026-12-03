import { ReactNode } from "react";

export function Container({
  children,
  className = "",
  reveal = false,
}: {
  children: ReactNode;
  className?: string;
  /** Fade/rise in on scroll (see [data-reveal] in globals.css). */
  reveal?: boolean;
}) {
  return (
    <div data-reveal={reveal || undefined} className={`mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </div>
  );
}
