type SkillRowProps = {
  label: string;
  items: string[];
};

export default function SkillRow({ label, items }: SkillRowProps) {
  return (
    <div className="grid gap-3 md:grid-cols-[14rem_1fr]">
      <dt className="font-medium text-white">{label}</dt>
      <dd className="flex flex-wrap gap-2">
        {items.map((item) => (
          <span key={item} className="chip">
            {item}
          </span>
        ))}
      </dd>
    </div>
  );
}