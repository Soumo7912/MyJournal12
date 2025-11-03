import { cn } from "@/lib/utils";

export const MOODS = [
  { emoji: "😊", label: "Happy", value: "happy" },
  { emoji: "😐", label: "Neutral", value: "neutral" },
  { emoji: "😢", label: "Sad", value: "sad" },
  { emoji: "😡", label: "Angry", value: "angry" },
  { emoji: "😴", label: "Tired", value: "tired" },
  { emoji: "💪", label: "Energetic", value: "energetic" },
  { emoji: "🌟", label: "Inspired", value: "inspired" },
] as const;

export type MoodValue = (typeof MOODS)[number]["value"];

interface MoodSelectorProps {
  value?: MoodValue;
  onChange: (mood: MoodValue) => void;
  size?: "sm" | "md" | "lg";
}

export default function MoodSelector({
  value,
  onChange,
  size = "md",
}: MoodSelectorProps) {
  const sizeClasses = {
    sm: "w-10 h-10 text-xl",
    md: "w-14 h-14 text-3xl",
    lg: "w-16 h-16 text-4xl",
  };

  return (
    <div className="flex flex-wrap gap-3">
      {MOODS.map((mood) => (
        <button
          key={mood.value}
          type="button"
          onClick={() => onChange(mood.value)}
          className={cn(
            "flex items-center justify-center rounded-full transition-all hover-elevate active-elevate-2",
            sizeClasses[size],
            value === mood.value
              ? "ring-2 ring-primary ring-offset-2 ring-offset-background scale-110"
              : "hover:scale-105"
          )}
          title={mood.label}
          data-testid={`mood-${mood.value}`}
        >
          {mood.emoji}
        </button>
      ))}
    </div>
  );
}
