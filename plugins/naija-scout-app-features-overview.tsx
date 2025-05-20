import React from "react";
import { Switch, Route, Redirect } from "react-router-dom";
import { motion } from "framer-motion";
import { useTheme } from "@heroui/use-theme";
import { Spinner } from "@heroui/react";

// Layouts
import MainLayout from "./layouts/main-layout";

// Pages
const Login = React.lazy(() => import("./pages/auth/login"));
const Register = React.lazy(() => import("./pages/auth/register"));
const PlayerDashboard = React.lazy(() => import("./pages/player/dashboard"));
const ScoutDashboard = React.lazy(() => import("./pages/scout/dashboard"));
const AcademyDashboard = React.lazy(() => import("./pages/academy/dashboard"));
const FanDashboard = React.lazy(() => import("./pages/fan/dashboard"));
const Onboarding = React.lazy(() => import("./pages/onboarding"));

// Additional pages
const PlayerProfile = React.lazy(() => import("./pages/player/profile"));
const PlayerVideos = React.lazy(() => import("./pages/player/videos"));
const PlayerTrials = React.lazy(() => import("./pages/player/trials"));
const PlayerAnalytics = React.lazy(() => import("./pages/player/analytics"));

const ScoutDiscover = React.lazy(() => import("./pages/scout/discover"));
const ScoutWatchlist = React.lazy(() => import("./pages/scout/watchlist"));
const ScoutTrials = React.lazy(() => import("./pages/scout/trials"));
const ScoutReports = React.lazy(() => import("./pages/scout/reports"));

const AcademyTrials = React.lazy(() => import("./pages/academy/trials"));
const AcademyRoster = React.lazy(() => import("./pages/academy/roster"));
const AcademyCoaches = React.lazy(() => import("./pages/academy/coaches"));

const FanPredictions = React.lazy(() => import("./pages/fan/predictions"));
const FanLearn = React.lazy(() => import("./pages/fan/learn"));
const FanClubs = React.lazy(() => import("./pages/fan/clubs"));

// Context
import { UserProvider } from "./context/user-context";

const App: React.FC = () => {
  const { setTheme } = useTheme();
  
  // Set dark theme by default for stadium floodlight vibe
  React.useEffect(() => {
    setTheme("dark");
  }, [setTheme]);

  return (
    <UserProvider>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="min-h-screen bg-background text-foreground"
      >
        <React.Suspense 
          fallback={
            <div className="flex h-screen w-full items-center justify-center">
              <Spinner size="lg" color="primary" />
            </div>
          }
        >
          <Switch>
            <Route path="/login" component={Login} />
            <Route path="/register" component={Register} />
            <Route path="/onboarding" component={Onboarding} />
            
            {/* Player Routes */}
            <Route path="/player" exact render={() => (
              <MainLayout>
                <PlayerDashboard />
              </MainLayout>
            )} />
            <Route path="/player/profile" render={() => (
              <MainLayout>
                <PlayerProfile />
              </MainLayout>
            )} />
            <Route path="/player/videos" render={() => (
              <MainLayout>
                <PlayerVideos />
              </MainLayout>
            )} />
            <Route path="/player/trials" render={() => (
              <MainLayout>
                <PlayerTrials />
              </MainLayout>
            )} />
            <Route path="/player/analytics" render={() => (
              <MainLayout>
                <PlayerAnalytics />
              </MainLayout>
            )} />
            
            {/* Scout Routes */}
            <Route path="/scout" exact render={() => (
              <MainLayout>
                <ScoutDashboard />
              </MainLayout>
            )} />
            <Route path="/scout/discover" render={() => (
              <MainLayout>
                <ScoutDiscover />
              </MainLayout>
            )} />
            <Route path="/scout/watchlist" render={() => (
              <MainLayout>
                <ScoutWatchlist />
              </MainLayout>
            )} />
            <Route path="/scout/trials" render={() => (
              <MainLayout>
                <ScoutTrials />
              </MainLayout>
            )} />
            <Route path="/scout/reports" render={() => (
              <MainLayout>
                <ScoutReports />
              </MainLayout>
            )} />
            
            {/* Academy Routes */}
            <Route path="/academy" exact render={() => (
              <MainLayout>
                <AcademyDashboard />
              </MainLayout>
            )} />
            <Route path="/academy/trials" render={() => (
              <MainLayout>
                <AcademyTrials />
              </MainLayout>
            )} />
            <Route path="/academy/roster" render={() => (
              <MainLayout>
                <AcademyRoster />
              </MainLayout>
            )} />
            <Route path="/academy/coaches" render={() => (
              <MainLayout>
                <AcademyCoaches />
              </MainLayout>
            )} />
            
            {/* Fan Routes */}
            <Route path="/fan" exact render={() => (
              <MainLayout>
                <FanDashboard />
              </MainLayout>
            )} />
            <Route path="/fan/predictions" render={() => (
              <MainLayout>
                <FanPredictions />
              </MainLayout>
            )} />
            <Route path="/fan/learn" render={() => (
              <MainLayout>
                <FanLearn />
              </MainLayout>
            )} />
            <Route path="/fan/clubs" render={() => (
              <MainLayout>
                <FanClubs />
              </MainLayout>
            )} />
            
            <Redirect from="/" to="/login" />
          </Switch>
        </React.Suspense>
      </motion.div>
    </UserProvider>
  );
};

export default App;