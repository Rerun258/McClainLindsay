type StoryProps = {
  name: string;
  story: string;
};

export default function Story({ name, story }: StoryProps) {
  return (
    <li>
      <h3 className="text-xl font-semibold text-white">{name}</h3>
      <div className="mt-2 max-w-prose space-y-3">
        {story.split("\n\n").map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </li>
  );
}