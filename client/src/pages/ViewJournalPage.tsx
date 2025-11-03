import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import EntryCard from "@/components/EntryCard";
import { MOODS, type MoodValue } from "@/components/MoodSelector";
import { Plus, Search, Filter } from "lucide-react";
import { format, startOfMonth, endOfMonth } from "date-fns";

//todo: remove mock functionality
const MOCK_ENTRIES = [
  {
    id: "1",
    title: "Morning Reflections",
    content: "Started my day with meditation and journaling. Feeling centered and ready to take on whatever comes my way. The morning light streaming through my window reminded me to appreciate the small things.",
    mood: "energetic" as MoodValue,
    date: new Date(2025, 10, 3, 7, 15),
  },
  {
    id: "2",
    title: "Gratitude Practice",
    content: "Three things I'm grateful for today: my health, supportive friends, and the opportunity to grow. Small moments of joy make all the difference in life.",
    mood: "happy" as MoodValue,
    date: new Date(2025, 10, 2, 20, 45),
  },
  {
    id: "3",
    title: "Challenging Day",
    content: "Today was tough. Work felt overwhelming and I struggled to stay focused. But I'm proud of myself for showing up and doing my best, even when it was hard.",
    mood: "tired" as MoodValue,
    date: new Date(2025, 10, 1, 18, 30),
  },
  {
    id: "4",
    title: "Weekend Adventures",
    content: "Explored a new hiking trail today. The views were breathtaking and I felt so alive being in nature. This is exactly what I needed to recharge.",
    mood: "inspired" as MoodValue,
    date: new Date(2025, 9, 30, 16, 20),
  },
  {
    id: "5",
    title: "Quiet Evening",
    content: "Just reading a good book and sipping tea. Sometimes the best evenings are the simple ones. Feeling peaceful and content.",
    mood: "neutral" as MoodValue,
    date: new Date(2025, 9, 29, 21, 10),
  },
  {
    id: "6",
    title: "Creative Flow",
    content: "Spent hours working on my art project. Lost track of time completely. There's something magical about being in a creative flow state.",
    mood: "inspired" as MoodValue,
    date: new Date(2025, 9, 28, 14, 45),
  },
];

export default function ViewJournalPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMoods, setSelectedMoods] = useState<MoodValue[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  const toggleMood = (mood: MoodValue) => {
    setSelectedMoods((prev) =>
      prev.includes(mood)
        ? prev.filter((m) => m !== mood)
        : [...prev, mood]
    );
  };

  //todo: remove mock functionality - filter entries
  const filteredEntries = MOCK_ENTRIES.filter((entry) => {
    const matchesSearch =
      !searchQuery ||
      entry.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entry.content.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesMood =
      selectedMoods.length === 0 || selectedMoods.includes(entry.mood);

    return matchesSearch && matchesMood;
  });

  const groupedEntries = filteredEntries.reduce((acc, entry) => {
    const monthKey = format(entry.date, "MMMM yyyy");
    if (!acc[monthKey]) acc[monthKey] = [];
    acc[monthKey].push(entry);
    return acc;
  }, {} as Record<string, typeof MOCK_ENTRIES>);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="mb-8 flex items-center justify-between gap-4">
          <h2 className="font-serif text-3xl font-semibold text-foreground">
            My Journal
          </h2>
          <Link href="/new-entry">
            <Button className="gap-2" data-testid="button-new-entry">
              <Plus className="w-5 h-5" />
              New Entry
            </Button>
          </Link>
        </div>

        <div className="mb-8 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search your entries..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
              data-testid="input-search"
            />
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowFilters(!showFilters)}
              className="gap-2"
              data-testid="button-toggle-filters"
            >
              <Filter className="w-4 h-4" />
              Filter by Mood
            </Button>
            {selectedMoods.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedMoods([])}
                data-testid="button-clear-filters"
              >
                Clear filters
              </Button>
            )}
          </div>

          {showFilters && (
            <div className="flex flex-wrap gap-2 p-4 rounded-lg bg-muted/30">
              {MOODS.map((mood) => (
                <Badge
                  key={mood.value}
                  variant={selectedMoods.includes(mood.value) ? "default" : "outline"}
                  className="cursor-pointer gap-1.5 px-3 py-1.5 text-sm hover-elevate active-elevate-2"
                  onClick={() => toggleMood(mood.value)}
                  data-testid={`filter-mood-${mood.value}`}
                >
                  <span>{mood.emoji}</span>
                  <span>{mood.label}</span>
                </Badge>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-8">
          {Object.entries(groupedEntries).length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">
                {searchQuery || selectedMoods.length > 0
                  ? "No entries found matching your filters"
                  : "No entries yet. Start journaling!"}
              </p>
            </div>
          ) : (
            Object.entries(groupedEntries).map(([monthKey, entries]) => (
              <div key={monthKey}>
                <h3 className="font-serif text-xl font-semibold mb-4 text-foreground">
                  {monthKey}
                </h3>
                <div className="space-y-4">
                  {entries.map((entry) => (
                    <EntryCard
                      key={entry.id}
                      {...entry}
                      onClick={() => console.log("View entry:", entry.id)}
                    />
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
