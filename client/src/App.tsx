import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/Home";
import ARFeatures from "@/pages/ARFeatures";
import NotFound from "@/pages/not-found";
import SensoryExperience from "@/components/SensoryExperience";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home}/>
      <Route path="/ar" component={ARFeatures}/>
      {/* Fallback to 404 */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="sensory-enhanced-app">
          <SensoryExperience />
          <Toaster />
          <Router />
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
