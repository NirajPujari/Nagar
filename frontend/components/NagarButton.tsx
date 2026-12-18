import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type NagarButtonVariant = "primary" | "secondary" | "text";

type NagarButtonBaseProps = {
  label?: string;
  icon?: ReactNode;
  variant?: NagarButtonVariant;
  className?: string;
};

type NagarButtonAsLink = NagarButtonBaseProps & {
  href: string;
} & Omit<ComponentPropsWithoutRef<typeof Link>, "href" | "className">;

type NagarButtonAsButton = NagarButtonBaseProps & {
  href?: undefined;
} & Omit<ComponentPropsWithoutRef<"button">, "className">;

export type NagarButtonProps = NagarButtonAsLink | NagarButtonAsButton;

const variantClasses: Record<NagarButtonVariant, string> = {
  primary:
    "bg-mustard px-[18px] text-ink hover:bg-mustard/90",
  secondary:
    "border border-ink bg-transparent px-[18px] text-ink hover:bg-ink hover:text-paper",
  text:
    "bg-transparent px-0 text-ink underline-offset-4 hover:text-mustard-deep hover:underline",
};

const baseClasses =
  "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[4px] py-3 font-sans text-sm font-semibold leading-none whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

export function NagarButton({
  label = "Visit Our Store",
  icon,
  variant = "primary",
  className,
  ...props
}: NagarButtonProps) {
  const classes = cn(baseClasses, variantClasses[variant], className);

  if ("href" in props && props.href !== undefined) {
    const { href, ...linkProps } = props;
    return (
      <Link href={href} className={classes} {...linkProps}>
        <span>{label}</span>
        {icon}
      </Link>
    );
  }

  return (
    <button
      type="button"
      className={classes}
      {...(props as Omit<ComponentPropsWithoutRef<"button">, "className">)}
    >
      <span>{label}</span>
      {icon}
    </button>
  );
}
