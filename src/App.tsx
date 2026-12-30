import { Switch, Route, Router as WouterRouter } from "wouter";
import { ThemeProvider } from "@/context/ThemeContext";

import LandingPage from "@/pages/LandingPage";
import TermsOfServicePage from "@/pages/TermsOfServicePage";
import PrivacyPolicyPage from "@/pages/PrivacyPolicyPage";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={LandingPage} />
      <Route path="/terms" component={TermsOfServicePage} />
      <Route path="/privacy" component={PrivacyPolicyPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ThemeProvider>
      <WouterRouter>
        <Router />
      </WouterRouter>
    </ThemeProvider>
  );
}

export default App;
