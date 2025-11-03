import { Card } from "@/components/ui/card";
import { MOODS, type MoodValue } from "./MoodSelector";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

interface EntryCardProps {
  id: string;
  title: string;
  content: string;
  mood: MoodValue;
  date: Date;
  onClick?: () => void;
  className?: string;
}

export default function EntryCard({
  title,
  content,
  mood,
  date,
  onClick,
  className,
}: EntryCardProps) {
  const moodEmoji = MOODS.find((m) => m.value === mood)?.emoji || "😊";
  
  const stripHtml = (html: string) => {
    const tmp = document.createElement("div");
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || "";
  };
  
  const plainText = stripHtml(content);
  const excerpt = plainText.length > 120 ? plainText.slice(0, 120) + "..." : plainText;

  return (
    <Card
      className={cn(
        "p-6 cursor-pointer transition-all hover-elevate active-elevate-2",
        className
      )}
      onClick={onClick}
      data-testid={`card-entry-${title.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <div className="flex gap-4">
        <div className="text-4xl flex-shrink-0" aria-label={`Mood: ${mood}`}>
          {moodEmoji}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-serif text-xl font-semibold mb-1 text-card-foreground truncate">
            {title}
          </h3>
          <time className="text-sm text-muted-foreground">
            {format(date, "EEEE, MMMM d, yyyy 'at' h:mm a")}
          </time>
          <p className="mt-3 text-card-foreground/90 leading-relaxed line-clamp-3">
            {excerpt}
          </p>
        </div>
      </div>
    </Card>
  );
}
