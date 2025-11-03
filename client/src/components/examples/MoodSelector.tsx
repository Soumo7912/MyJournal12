import { useState } from "react";
import MoodSelector, { type MoodValue } from "../MoodSelector";

export default function MoodSelectorExample() {
  const [mood, setMood] = useState<MoodValue>("happy");

  return (
    <div className="p-8">
      <MoodSelector value={mood} onChange={setMood} />
    </div>
  );
}
