import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch, useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import BottomNavigation from "./components/BottomNavigation";
import Learning from "./pages/Learning";
import Activities from "./pages/Activities";
import CoCreators from "./pages/CoCreators";
import PersonalCenter from "./pages/PersonalCenter";
import ArticleDetail from "./pages/ArticleDetail";
import ActivityDetail from "./pages/ActivityDetail";
import CoCreatorDetail from "./pages/CoCreatorDetail";
import AdminPanel from "./pages/AdminPanel";
import Bookmarks from "./pages/Bookmarks";
import History from "./pages/History";
import About from "./pages/About";
import Feedback from "./pages/Feedback";
import CoCreatorApply from "./pages/CoCreatorApply";
import MyRegistrations from "./pages/MyRegistrations";
import AIAssistantPage from "./pages/AIAssistantPage";
import SplashScreen from "./pages/SplashScreen";
import StewardsPage from "./pages/StewardsPage";
import StewardDetailPage from "./pages/StewardDetailPage";
import StewardApplicationPage from "./pages/StewardApplicationPage";
import StewardApplicationSuccessPage from "./pages/StewardApplicationSuccessPage";
import ActivitiesPage from "./pages/ActivitiesPage";
import ActivityDetailPage from "./pages/ActivityDetailPage";
import ActivityRegistrationPage from "./pages/ActivityRegistrationPage";
import ActivityRegistrationSuccessPage from "./pages/ActivityRegistrationSuccessPage";
import ActivityInitiatePage from "./pages/ActivityInitiatePage";
import ActivityInitiateSuccessPage from "./pages/ActivityInitiateSuccessPage";
import ArticleDetailPage from "./pages/ArticleDetailPage";
import { useEffect, useState } from "react";

const isDetailPage = (path: string) =>
  path.startsWith("/article/") ||
  path.startsWith("/activity/") ||
  path.startsWith("/activities/") ||
  path.startsWith("/co-creator/") ||
  path.startsWith("/stewards/") ||
  path.startsWith("/steward-apply/") ||
  path.startsWith("/steward-application-success") ||
  path.startsWith("/bookmarks") ||
  path.startsWith("/history") ||
  path.startsWith("/about") ||
  path.startsWith("/feedback") ||
  path.startsWith("/co-creator-apply") ||
  path.startsWith("/my-registrations") ||
  path.startsWith("/ai-assistant");

function Router() {
  const [location] = useLocation();

  // Don't show bottom nav on admin pages or detail pages
  const showBottomNav = !location.startsWith("/admin") && !isDetailPage(location);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {showBottomNav && <BottomNavigation />}
      <div className="flex-1 overflow-y-auto">
        <Switch>
          <Route path={"/"} component={Learning} />
          <Route path={"/learning"} component={Learning} />
          <Route path={"/activities"} component={ActivitiesPage} />
          <Route path={"/co-creators"} component={CoCreators} />
          <Route path={"/stewards"} component={StewardsPage} />
          <Route path={"/me"} component={PersonalCenter} />
          <Route path={"/personal"} component={PersonalCenter} />
          <Route path={"/ai-assistant"} component={AIAssistantPage} />
          <Route path={"/article/:slug"} component={ArticleDetailPage} />
          <Route path={"/activities/:id"} component={ActivityDetailPage} />
          <Route path={"/activities/:id/register"} component={ActivityRegistrationPage} />
          <Route path={"/activities/:id/registration-success"} component={ActivityRegistrationSuccessPage} />
          <Route path={"/activities/initiate"} component={ActivityInitiatePage} />
          <Route path={"/activities/initiate-success"} component={ActivityInitiateSuccessPage} />
          <Route path={"/activity/:slug"} component={ActivityDetail} />
          <Route path={"/co-creator/:slug"} component={CoCreatorDetail} />
          <Route path={"/stewards/:slug"} component={StewardDetailPage} />
          <Route path={"/steward-apply/:slug"} component={StewardApplicationPage} />
          <Route path={"/steward-application-success"} component={StewardApplicationSuccessPage} />
          <Route path={"/bookmarks"} component={Bookmarks} />
          <Route path={"/history"} component={History} />
          <Route path={"/about"} component={About} />
          <Route path={"/feedback"} component={Feedback} />
          <Route path={"/co-creator-apply"} component={CoCreatorApply} />
          <Route path={"/my-registrations"} component={MyRegistrations} />
          <Route path={"/admin/*"} component={AdminPanel} />
          <Route path={"/404"} component={NotFound} />
          <Route component={NotFound} />
        </Switch>
      </div>
    </div>
  );
}

function App() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const splashShown = sessionStorage.getItem("splashShown");
    if (splashShown) {
      setShowSplash(false);
    } else {
      const timer = setTimeout(() => {
        sessionStorage.setItem("splashShown", "true");
        setShowSplash(false);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          {showSplash ? <SplashScreen /> : <Router />}
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
