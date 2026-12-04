import { Button as MantineButton, type ButtonProps as MantineButtonProps } from "@mantine/core";
import { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

/**
 * Site buttons, built on Mantine's Button (brand colors/radius come from
 * lib/theme.ts). "primary" = filled brand color, "secondary" = outlined.
 * Extra Mantine props (leftSection, loading, fullWidth, size...) pass through.
 */
type Variant = "primary" | "secondary";
const variantMap: Record<Variant, MantineButtonProps["variant"]> = { primary: "filled", secondary: "default" };

type Shared = {
  variant?: Variant;
  children: ReactNode;
  className?: string;
} & Omit<MantineButtonProps, "variant" | "children" | "className">;

export function Button({
  variant = "primary",
  children,
  ...props
}: Shared & Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof Shared | "color" | "style">) {
  return (
    <MantineButton variant={variantMap[variant]} {...props}>
      {children}
    </MantineButton>
  );
}

/** A link that looks like a button. Keeps data-lead and other <a> attributes. */
export function ButtonLink({
  variant = "primary",
  children,
  ...props
}: Shared & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof Shared | "color" | "style">) {
  return (
    <MantineButton component="a" variant={variantMap[variant]} {...props}>
      {children}
    </MantineButton>
  );
}
