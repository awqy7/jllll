import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow: ReactNode;
  title: string;
  description: string;
  centered?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false
}: SectionHeadingProps) {
  return (
    <div className={centered ? "mx-auto max-w-4xl text-center" : "max-w-4xl"}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className={`section-title ${centered ? "mx-auto" : ""}`}>{title}</h2>
      <p className={`section-copy ${centered ? "mx-auto" : ""}`}>{description}</p>
    </div>
  );
}
