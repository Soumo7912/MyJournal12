import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Plus } from "lucide-react";
import EntryCard from "@/components/EntryCard";
import MoodSelector, { type MoodValue } from "@/components/MoodSelector";
import { format } from "date-fns";

//todo: remove mock functionality
const MOCK_RECENT_ENTRIES = [
  {
    id: "1",
    title: "Morning Reflections",
    content: "Started my day with meditation and journaling. Feeling centered and ready to take on whatever comes my way.",
    mood: "energetic" as MoodValue,
    date: new Date(2025, 10, 3, 7, 15),
  },
  {
    id: "2",
    title: "Gratitude Practice",
    content: "Three things I'm grateful for today: my health, supportive friends, and the opportunity to grow. Small moments of joy make all the difference.",
    mood: "happy" as MoodValue,
    date: new Date(2025, 10, 2, 20, 45),
  },
  {
    id: "3",
    title: "Challenging Day",
    content: "Today was tough. Work felt overwhelming and I struggled to stay focused. But I'm proud of myself for showing up and doing my best.",
    mood: "tired" as MoodValue,
    date: new Date(2025, 10, 1, 18, 30),
  },
];

export default function HomePage() {
  const [quickMood, setQuickMood] = useState<MoodValue | undefined>();
  const userName = "Sarah"; //todo: remove mock functionality
  const today = format(new Date(), "EEEE, MMMM d, yyyy");

  const handleQuickEntry = () => {
    console.log("Quick entry with mood:", quickMood);
    //todo: remove mock functionality - navigate to new entry with pre-selected mood
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="mb-12">
          <h2 className="font-serif text-3xl font-semibold mb-2 text-foreground">
            Welcome back, {userName}
          </h2>
          <p className="text-muted-foreground">{today}</p>
        </div>

        <Card className="p-8 mb-12">
          <h3 className="font-serif text-xl font-semibold mb-6 text-card-foreground">
            How are you feeling today?
          </h3>
          <MoodSelector value={quickMood} onChange={setQuickMood} size="lg" />
          <div className="mt-8 flex gap-3">
            <Link href="/new-entry">
              <Button size="lg" className="gap-2" data-testid="button-new-entry">
                <Plus className="w-5 h-5" />
                New Entry
              </Button>
            </Link>
            {quickMood && (
              <Button
                size="lg"
                variant="outline"
                onClick={handleQuickEntry}
                data-testid="button-quick-entry"
              >
                Quick Entry
              </Button>
            )}
          </div>
        </Card>

        <div className="mb-6 flex items-center justify-between">
          <h3 className="font-serif text-2xl font-semibold text-foreground">
            Recent Entries
          </h3>
          <Link href="/journal">
            <Button variant="ghost" data-testid="link-view-all">
              View All
            </Button>
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {MOCK_RECENT_ENTRIES.map((entry) => (
            <EntryCard
              key={entry.id}
              {...entry}
              onClick={() => console.log("View entry:", entry.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
