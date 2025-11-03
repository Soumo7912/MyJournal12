import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import MoodSelector, { type MoodValue } from "@/components/MoodSelector";
import { ChevronLeft, Save, X } from "lucide-react";
import { format } from "date-fns";
import { useToast } from "@/hooks/use-toast";

export default function NewEntryPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [mood, setMood] = useState<MoodValue | undefined>();
  const [date, setDate] = useState(format(new Date(), "yyyy-MM-dd"));

  const handleSave = () => {
    if (!title.trim()) {
      toast({
        title: "Title required",
        description: "Please add a title to your entry",
        variant: "destructive",
      });
      return;
    }

    console.log("Saving entry:", { title, content, mood, date });
    //todo: remove mock functionality - save to backend
    toast({
      title: "Entry saved",
      description: "Your journal entry has been saved successfully",
    });
    setLocation("/");
  };

  const handleDiscard = () => {
    if (title || content) {
      const confirmed = window.confirm(
        "Are you sure you want to discard this entry?"
      );
      if (!confirmed) return;
    }
    setLocation("/");
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-6 py-8">
        <Button
          variant="ghost"
          className="mb-6 gap-2"
          onClick={() => setLocation("/")}
          data-testid="button-back"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to Journal
        </Button>

        <div className="space-y-8">
          <div>
            <Input
              type="text"
              placeholder="Entry title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="text-2xl font-serif font-semibold border-0 px-0 focus-visible:ring-0 placeholder:text-muted-foreground/50"
              data-testid="input-title"
            />
          </div>

          <div className="flex items-center gap-3">
            <Label className="text-sm font-semibold uppercase tracking-wide text-foreground">
              Date
            </Label>
            <Input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-auto"
              data-testid="input-date"
            />
          </div>

          <div className="space-y-3">
            <Label className="text-sm font-semibold uppercase tracking-wide text-foreground">
              How are you feeling?
            </Label>
            <MoodSelector value={mood} onChange={setMood} />
          </div>

          <div className="space-y-3">
            <Label className="text-sm font-semibold uppercase tracking-wide text-foreground">
              Your thoughts
            </Label>
            <Textarea
              placeholder="Write your thoughts here..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="min-h-[400px] text-base leading-loose resize-none border-0 px-0 focus-visible:ring-0 placeholder:text-muted-foreground/50"
              data-testid="input-content"
            />
          </div>
        </div>

        <div className="fixed bottom-0 left-0 right-0 border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
          <div className="max-w-3xl mx-auto px-6 py-4 flex gap-3 justify-end">
            <Button
              variant="ghost"
              onClick={handleDiscard}
              className="gap-2"
              data-testid="button-discard"
            >
              <X className="w-4 h-4" />
              Discard
            </Button>
            <Button onClick={handleSave} className="gap-2" data-testid="button-save">
              <Save className="w-4 h-4" />
              Save Entry
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
