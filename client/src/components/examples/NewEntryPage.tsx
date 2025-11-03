import NewEntryPage from "../../pages/NewEntryPage";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "../ThemeProvider";

export default function NewEntryPageExample() {
  return (
    <ThemeProvider>
      <NewEntryPage />
      <Toaster />
    </ThemeProvider>
  );
}
