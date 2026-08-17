// ClientSphere Executive Ledger: application routes keep the dashboard and profile dossier within one coherent workspace.
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import CustomerProfile from "./pages/CustomerProfile";
import Home from "./pages/Home";
import HomeEnglish from "./pages/HomeEnglish";

function ArabicHome() {
  return <Home />;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={ArabicHome} />
      <Route path="/en" component={HomeEnglish} />
      <Route path="/customers/:id" component={CustomerProfile} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster position="top-right" richColors closeButton />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
