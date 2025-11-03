import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import Header from "@/components/Header";
import HomePage from "@/pages/HomePage";
import NewEntryPage from "@/pages/NewEntryPage";
import ViewJournalPage from "@/pages/ViewJournalPage";
import AuthPage from "@/pages/AuthPage";
import NotFound from "@/pages/not-found";

function Router() {
  //todo: remove mock functionality - add real authentication check
  const isAuthenticated = true;

  if (!isAuthenticated) {
    return <AuthPage />;
  }

  return (
    <>
      <Header
        userName="Sarah Johnson"
        onLogout={() => console.log("Logout")}
      />
      <Switch>
        <Route path="/" component={HomePage} />
        <Route path="/new-entry" component={NewEntryPage} />
        <Route path="/journal" component={ViewJournalPage} />
        <Route component={NotFound} />
      </Switch>
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
