import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LogIn } from "lucide-react";

export default function AuthPage() {
  const handleLogin = () => {
    console.log("Login with Replit Auth");
    //todo: remove mock functionality - integrate Replit Auth
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <Card className="w-full max-w-md p-8">
        <div className="text-center mb-8">
          <h1 className="font-serif text-4xl font-bold mb-3 text-foreground">
            MyJournal
          </h1>
          <p className="text-muted-foreground">
            Your personal space for reflection and growth
          </p>
        </div>

        <div className="space-y-4">
          <Button
            size="lg"
            className="w-full gap-2"
            onClick={handleLogin}
            data-testid="button-login"
          >
            <LogIn className="w-5 h-5" />
            Sign in with Replit
          </Button>

          <p className="text-xs text-center text-muted-foreground">
            By signing in, you agree to keep your thoughts safe and private
          </p>
        </div>
      </Card>
    </div>
  );
}
