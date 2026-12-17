import type { ReactNode } from "react";
import Reveal from "./Revealt";

type SectionProps = {
  id: string;
  title: string;
  children: ReactNode;
};

export default function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} className="section">
      <Reveal>
        <h2 className="section-title">{title}</h2>
        {children}
      </Reveal>
    </section>
  );
}