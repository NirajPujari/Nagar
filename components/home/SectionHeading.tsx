import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("flex flex-col items-start gap-3.5", className)}>
      <p className="font-sans text-xs font-semibold uppercase leading-none tracking-[2px] text-muted-ink sm:text-[13px]">
        {eyebrow}
      </p>
      <h2 className="font-serif text-4xl font-normal leading-[1.08] text-ink md:text-[52px]">
        {title}
      </h2>
      {description ? (
        <p className="max-w-2xl font-sans text-base font-normal leading-[1.6] text-muted-ink md:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
