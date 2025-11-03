import { useState } from "react";
import RichTextEditor from "../RichTextEditor";

export default function RichTextEditorExample() {
  const [content, setContent] = useState(
    "<p>This is a <b>rich text</b> editor with <i>formatting</i> options!</p>"
  );

  return (
    <div className="p-8 max-w-3xl">
      <RichTextEditor
        value={content}
        onChange={setContent}
        placeholder="Start writing your thoughts..."
      />
      <div className="mt-4 p-4 bg-muted rounded-lg">
        <h3 className="font-semibold mb-2">Output HTML:</h3>
        <pre className="text-xs overflow-auto">{content}</pre>
      </div>
    </div>
  );
}
