import "./styles.css";

type StoryProps = {
  name: string;
  shortDescription: string;
  longDescription?: string;
};

export default function Story({ name, shortDescription, longDescription }: StoryProps) {
  return (
    <article className="story">
      <h3 className="story-name">{name}</h3>
      <div>
        <p className="story-hook">{shortDescription}</p>

        {longDescription && (
          <details className="story-toggle">
            <summary className="story-summary">
              Read the story
              <span aria-hidden className="story-arrow">
                ›
              </span>
            </summary>
            <div className="story-body">
              {longDescription
              .split(/\n\s*\n/)
              .map((paragraph) => paragraph.trim())
              .map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </details>
        )}
      </div>
    </article>
  );
}