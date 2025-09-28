import { Switch, Route } from "wouter";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { Suspense, lazy } from "react";
import Home from "@/pages/Home";
import NotFound from "@/pages/not-found";

// Lazy load heavy components
const ARFeatures = lazy(() => import("@/pages/ARFeatures"));
const SensoryExperience = lazy(() => import("@/components/SensoryExperience"));

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home}/>
      <Route path="/ar">
        <Suspense fallback={
          <div className="container mx-auto px-4 py-8 max-w-4xl">
            <div className="flex items-center justify-center min-h-[400px]">
              <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                <p className="text-muted-foreground">Carregando experiências AR...</p>
              </div>
            </div>
          </div>
        }>
          <ARFeatures />
        </Suspense>
      </Route>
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
          <Suspense fallback={null}>
            <SensoryExperience />
          </Suspense>
          <Toaster />
          <Router />
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
