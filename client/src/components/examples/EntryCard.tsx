import EntryCard from "../EntryCard";

export default function EntryCardExample() {
  return (
    <div className="p-8 max-w-2xl">
      <EntryCard
        id="1"
        title="A Beautiful Morning"
        content="Today started with a peaceful walk in the park. The sun was shining, birds were singing, and I felt truly grateful for the simple moments in life."
        mood="happy"
        date={new Date(2025, 10, 3, 8, 30)}
        onClick={() => console.log("Entry clicked")}
      />
    </div>
  );
}
