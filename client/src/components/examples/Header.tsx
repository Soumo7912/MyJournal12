import Header from "../Header";
import { ThemeProvider } from "../ThemeProvider";

export default function HeaderExample() {
  return (
    <ThemeProvider>
      <Header
        userName="Sarah Johnson"
        onLogout={() => console.log("Logout triggered")}
      />
    </ThemeProvider>
  );
}
