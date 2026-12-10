import type { ReactNode } from "react";

type ProjectProps = {
  name: string;
  meta: string;
  featured?: boolean;
  href?: string;
  linkLabel?: string;
  children: ReactNode;
};

export default function Project({ name, meta, featured, href, linkLabel, children }: ProjectProps) {
  return (
    <li className={`panel ${featured ? "md:col-span-2" : ""}`}>
      <h3 className={`font-semibold leading-snug tracking-tight text-white ${featured ? "text-3xl" : "text-xl"}`}>
        {name}
      </h3>
      <p className="mt-1 text-sm text-accent">{meta}</p>
      <ul className="bullets mt-4">{children}</ul>
      {href && (
        <p className="mt-6">
          <a className="text-link font-medium text-white" href={href}>
            {linkLabel}
          </a>
        </p>
      )}
    </li>
  );
}