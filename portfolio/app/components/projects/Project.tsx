type ProjectProps = {
  name: string;
  meta: string;
  featured?: boolean;
  href?: string;
  github?: string;
  linkLabel?: string;
  video?: string;
  shortDescription?: string;
  longDescription?: string;
  tech?: string[];
  skills?: string[];
};

export default function Project({
  name,
  meta,
  featured,
  href,
  github,
  linkLabel,
  video,
  shortDescription,
  longDescription,
  tech,
  skills,
}: ProjectProps) {
  return (
    <li className={`panel ${featured ? "md:col-span-2" : ""}`}>
      <h3 className={`font-semibold leading-snug tracking-tight text-white ${featured ? "text-3xl" : "text-xl"}`}>
        {name}
      </h3>
      <p className="mt-1 text-sm text-accent">{meta}</p>

      {shortDescription && <p className="mt-4 max-w-prose">{shortDescription}</p>}

      {tech && tech.length > 0 && (
        <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-2">
          {tech.map((item) => (
            <li key={item} className="chip chip-tech">
              {item}
            </li>
          ))}
        </ul>
      )}

      {skills && skills.length > 0 && (
        <ul aria-label="Skills" className="mt-2 flex flex-wrap gap-2">
          {skills.map((item) => (
            <li key={item} className="chip">
              {item}
            </li>
          ))}
        </ul>
      )}

      {longDescription && (
        <details className="mt-5">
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