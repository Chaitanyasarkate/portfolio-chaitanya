interface TechBadgeListProps {
  items: string[];
  label?: string;
}

/**
 * Renders a wrapped row of dark-slate/teal technology pills.
 */
export function TechBadgeList({
  items,
  label = "Technologies used",
}: TechBadgeListProps) {
  return (
    <ul className="mt-2 flex flex-wrap" aria-label={label}>
      {items.map((tech) => (
        <li key={tech} className="mr-1.5 mt-2">
          <div className="flex items-center rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-300">
            {tech}
          </div>
        </li>
      ))}
    </ul>
  );
}
