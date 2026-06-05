import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import Home from "@/pages/home";
import LogoIdentity from "@/pages/logo-identity";
import LogoIdentityDetails from "@/pages/logo-identity-details";
import SocialMedia from "@/pages/social-media";
import Motion from "@/pages/motion";
import Branding from "@/pages/branding";
import WebDesign from "@/pages/web-design";
import Saudi from "@/pages/saudi";
import GCC from "@/pages/gcc";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/logo-identity" component={LogoIdentity} />
      <Route path="/logo-identity/:slug" component={LogoIdentityDetails} />
      <Route path="/social-media" component={SocialMedia} />
      <Route path="/motion" component={Motion} />
      <Route path="/branding" component={Branding} />
      <Route path="/web-design" component={WebDesign} />
      <Route path="/saudi" component={Saudi} />
      <Route path="/gcc" component={GCC} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;