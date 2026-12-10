import type { ReactNode } from "react";

type JobProps = {
  role: string;
  place: string;
  dates: string;
  current?: boolean;
  children: ReactNode;
};

export default function Job({ role, place, dates, current, children }: JobProps) {
  return (
    <li className="relative pb-10 pl-6 last:pb-0 sm:pl-8">
      <span
        aria-hidden
        className={`absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full ${current ? "bg-accent" : "bg-dim"}`}
      />
      <p className="text-sm text-muted">{dates}</p>
      <h3 className="text-xl font-semibold text-white">{role}</h3>
      <p className="text-muted">{place}</p>
      <details className="mt-3" open={current}>
        <summary className="cursor-pointer text-sm text-accent">Details</summary>
        <ul className="bullets mt-3 max-w-prose">{children}</ul>
      </details>
    </li>
  );
}