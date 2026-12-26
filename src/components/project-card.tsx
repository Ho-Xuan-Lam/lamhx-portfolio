import { Badge } from "@/components/ui/badge";

interface Props {
  title: string;
  meta: string;
  highlights: readonly string[];
  tags: readonly string[];
}

export function ProjectCard({ title, meta, highlights, tags }: Props) {
  return (
    <div className="flex flex-col h-full gap-3 border border-border rounded-xl p-6">
      <div className="flex flex-col gap-1">
        <h3 className="font-semibold">{title}</h3>
        <p className="text-xs text-muted-foreground">{meta}</p>
      </div>
      <ul className="flex-1 list-disc pl-4 space-y-1.5 text-sm text-pretty leading-relaxed text-muted-foreground">
        {highlights.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-1 mt-auto">
        {tags.map((tag) => (
          <Badge
            key={tag}
            className="text-[11px] font-medium border border-border h-6 w-fit px-2"
            variant="outline"
          >
            {tag}
          </Badge>
        ))}
      </div>
    </div>
  );
}
