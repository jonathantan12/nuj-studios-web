import type { ReactNode } from "react";

export default function PageHero({
  title,
  intro,
  children,
  art,
}: {
  title: string;
  intro?: string;
  children?: ReactNode;
  art?: ReactNode;
}) {
  return (
    <section className={art ? "page-hero has-art" : "page-hero"}>
      <div className="page-hero-inner">
        <h1>{title}</h1>
        {intro && <p className="page-hero-intro">{intro}</p>}
        {children}
      </div>
      {art}
    </section>
  );
}
