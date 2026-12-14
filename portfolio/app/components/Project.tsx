import type { ReactNode } from "react";

type ProjectProps = {
  name: string;
  meta: string;
  featured?: boolean;
  href?: string;
  github?: string;
  linkLabel?: string;
  children?: ReactNode;
  video?: string;
  shortDescription?: string;
  longDescription?: string;
};

export default function Project({
  name,
  meta,
  featured,
  href,
  github,
  linkLabel,
  children,
  video,
  shortDescription,
  longDescription,
}: ProjectProps) {
  return (
    <li className={`panel ${featured ? "md:col-span-2" : ""}`}>
      <h3 className={`font-semibold leading-snug tracking-tight text-white ${featured ? "text-3xl" : "text-xl"}`}>
        {name}
      </h3>
      <p className="mt-1 text-sm text-accent">{meta}</p>

      {shortDescription && <p className="mt-4 max-w-prose">{shortDescription}</p>}

      {children && <ul className="bullets mt-4">{children}</ul>}

      {longDescription && (
        <details className="mt-4">
          <summary className="cursor-pointer text-sm text-accent">More about this project</summary>
          <div className="mt-3 max-w-prose space-y-3">
            {longDescription.split("\n\n").map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </details>
      )}

      {(href || github || video) && (
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
          {href && (
            <a className="project-link" href={href}>
              {linkLabel}
            </a>
          )}
          {github && (
            <a className="project-link" href={github} target="_blank" rel="noopener noreferrer">
              View on GitHub
            </a>
          )}
          {video && (
            <a className="project-link" href={video} target="_blank" rel="noopener noreferrer">
              Watch Demo
            </a>
          )}
        </div>
      )}
    </li>
  );
}