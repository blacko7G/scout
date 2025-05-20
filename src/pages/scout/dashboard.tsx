import React from "react";
import { motion } from "framer-motion";
import { Card, CardBody, CardHeader, Button, Tabs, Tab } from "@heroui/react";
import { Icon } from "@iconify/react";
import { useUser } from "../../context/user-context";

// Components
import StatCard from "../../components/common/stats-card";
import PlayerCard from "../../components/common/player-card";
import PlayerDiscoveryFilter from "../../components/scout/player-discovery-filter";
import NaijaCoinWidget from "../../components/common/naijacoin-widget";

const ScoutDashboard: React.FC = () => {
  const { user, addXp } = useUser();
  const [activeTab, setActiveTab] = React.useState("discover");
  
  // Mock data
  const recommendedPlayers = [
    {
      id: "p1",
      name: "David Okonkwo",
      position: "Striker",
      team: "Lagos City FC",
      rating: 8.2,
      avatar: "https://img.heroui.chat/image/avatar?w=200&h=200&u=101",
      verified: true,
      stats: {
        goals: 12,
        assists: 5,
        matches: 18
      }
    },
    {
      id: "p2",
      name: "Emmanuel Adebayo",
      position: "Midfielder",
      team: "Abuja United",
      rating: 7.8,
      avatar: "https://img.heroui.chat/image/avatar?w=200&h=200&u=102",
      verified: true,
      stats: {
        goals: 6,
        assists: 10,
        matches: 20
      }
    },
    {
      id: "p3",
      name: "Ibrahim Hassan",
      position: "Defender",
      team: "Kano Stars",
      rating: 7.5,
      avatar: "https://img.heroui.chat/image/avatar?w=200&h=200&u=103",
      verified: false,
      stats: {
        goals: 1,
        assists: 3,
        matches: 22
      }
    },
    {
      id: "p4",
      name: "Chukwu Eze",
      position: "Goalkeeper",
      team: "Enugu Rangers",
      rating: 8.0,
      avatar: "https://img.heroui.chat/image/avatar?w=200&h=200&u=104",
      verified: true,
      stats: {
        goals: 0,
        assists: 0,
        matches: 19
      }
    }
  ];
  
  // Event handlers
  const handleViewProfile = (id: string) => {
    console.log("View profile:", id);
    // Add XP for viewing a profile
    addXp(5);
  };
  
  const handleAddToWatchlist = (id: string) => {
    console.log("Add to watchlist:", id);
    // Add XP for adding to watchlist
    addXp(10);
  };
  
  const handleApplyFilters = (filters: any) => {
    console.log("Apply filters:", filters);
  };
  
  const handleResetFilters = () => {
    console.log("Reset filters");
  };
  
  const handleEarnMoreCoins = () => {
    console.log("Earn more coins");
  };
  
  if (!user) return null;
  
  return (
    <div className="flex flex-col gap-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold">Scout Dashboard</h1>
            <p className="text-default-500">Discover and evaluate talent</p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="flat"
              color="primary"
              startContent={<Icon icon="lucide:bookmark" />}
            >
              Watchlist
            </Button>
            <Button
              color="primary"
              startContent={<Icon icon="lucide:plus" />}
            >
              Create Trial
            </Button>
          </div>
        </div>
      </motion.div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          title="Players Scouted"
          value="24"
          icon="lucide:users"
          color="primary"
        />
        <StatCard
          title="Watchlist"
          value="12"
          icon="lucide:bookmark"
          color="secondary"
        />
        <StatCard
          title="Trial Applications"
          value="8"
          icon="lucide:clipboard-check"
          color="success"
        />
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Tabs 
            aria-label="Scout Dashboard Tabs" 
            selectedKey={activeTab}
            onSelectionChange={setActiveTab as any}
            color="primary"
            variant="underlined"
            classNames={{
              tabList: "gap-6",
              cursor: "w-full bg-primary",
              tab: "max-w-fit px-0 h-12",
            }}
          >
            <Tab
              key="discover"
              title={
                <div className="flex items-center gap-2">
                  <Icon icon="lucide:search" />
                  <span>Discover</span>
                </div>
              }
            >
              <div className="mt-6 grid grid-cols-1 gap-6">
                <PlayerDiscoveryFilter 
                  onApplyFilters={handleApplyFilters}
                  onResetFilters={handleResetFilters}
                />
                
                <Card className="border border-divider">
                  <CardHeader className="flex justify-between items-center">
                    <div>
                      <h3 className="text-lg font-semibold">Recommended Players</h3>
                      <p className="text-default-500 text-sm">Based on your preferences</p>
                    </div>
                    <Button
                      variant="flat"
                      color="primary"
                      endContent={<Icon icon="lucide:chevron-right" />}
                    >
                      View All
                    </Button>
                  </CardHeader>
                  <CardBody>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {recommendedPlayers.map((player) => (
                        <PlayerCard
                          key={player.id}
                          id={player.id}
                          name={player.name}
                          position={player.position}
                          team={player.team}
                          rating={player.rating}
                          avatar={player.avatar}
                          verified={player.verified}
                          stats={player.stats}
                          onViewProfile={handleViewProfile}
                          onAddToWatchlist={handleAddToWatchlist}
                        />
                      ))}
                    </div>
                  </CardBody>
                </Card>
              </div>
            </Tab>
            <Tab
              key="watchlist"
              title={
                <div className="flex items-center gap-2">
                  <Icon icon="lucide:bookmark" />
                  <span>Watchlist</span>
                </div>
              }
            >
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                {recommendedPlayers.slice(0, 2).map((player) => (
                  <PlayerCard
                    key={player.id}
                    id={player.id}
                    name={player.name}
                    position={player.position}
                    team={player.team}
                    rating={player.rating}
                    avatar={player.avatar}
                    verified={player.verified}
                    stats={player.stats}
                    onViewProfile={handleViewProfile}
                    onAddToWatchlist={handleAddToWatchlist}
                  />
                ))}
              </div>
            </Tab>
            <Tab
              key="trials"
              title={
                <div className="flex items-center gap-2">
                  <Icon icon="lucide:clipboard-check" />
                  <span>Trials</span>
                </div>
              }
            >
              <div className="mt-6 flex flex-col items-center justify-center py-12">
                <Icon icon="lucide:clipboard-plus" className="text-6xl text-default-300 mb-4" />
                <h3 className="text-xl font-semibold mb-2">No Trials Created Yet</h3>
                <p className="text-default-500 mb-6 text-center max-w-md">
                  Create your first trial to start receiving applications from talented players.
                </p>
                <Button 
                  color="primary"
                  startContent={<Icon icon="lucide:plus" />}
                >
                  Create Trial
                </Button>
              </div>
            </Tab>
            <Tab
              key="reports"
              title={
                <div className="flex items-center gap-2">
                  <Icon icon="lucide:file-text" />
                  <span>Reports</span>
                </div>
              }
            >
              <div className="mt-6 flex flex-col items-center justify-center py-12">
                <Icon icon="lucide:file-plus" className="text-6xl text-default-300 mb-4" />
                <h3 className="text-xl font-semibold mb-2">No Scouting Reports Yet</h3>
                <p className="text-default-500 mb-6 text-center max-w-md">
                  Create detailed scouting reports to track player development and share insights.
                </p>
                <Button 
                  color="primary"
                  startContent={<Icon icon="lucide:plus" />}
                >
                  Create Report
                </Button>
              </div>
            </Tab>
          </Tabs>
        </div>
        
        <div className="flex flex-col gap-6">
          <NaijaCoinWidget
            coins={user.stats.coins || 0}
            dailyGoal={50}
            dailyProgress={25}
            onEarnMore={handleEarnMoreCoins}
          />
          
          <Card className="border border-divider">
            <CardBody>
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">Pro Scouting Tools</h3>
                  <Icon icon="lucide:tool" className="text-primary" />
                </div>
                
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-default-50">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                      <Icon icon="lucide:video" className="text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium">Video Analysis</h4>
                      <p className="text-xs text-default-500">Detailed breakdown of player footage</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-default-50">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                      <Icon icon="lucide:bar-chart-2" className="text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium">Advanced Stats</h4>
                      <p className="text-xs text-default-500">In-depth performance metrics</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-default-50">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                      <Icon icon="lucide:file-text" className="text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium">Report Templates</h4>
                      <p className="text-xs text-default-500">Professional scouting reports</p>
                    </div>
                  </div>
                </div>
                
                <Button 
                  color="primary" 
                  className="w-full"
                  startContent={<Icon icon="lucide:zap" />}
                >
                  Upgrade to Pro
                </Button>
              </div>
            </CardBody>
          </Card>
          
          <Card className="border border-divider">
            <CardBody>
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">Quick Actions</h3>
                  <Icon icon="lucide:zap" className="text-warning" />
                </div>
                
                <div className="flex flex-col gap-2">
                  <Button
                    variant="flat"
                    startContent={<Icon icon="lucide:plus-circle" />}
                    className="justify-start"
                  >
                    Create Trial
                  </Button>
                  <Button
                    variant="flat"
                    startContent={<Icon icon="lucide:file-plus" />}
                    className="justify-start"
                  >
                    New Scouting Report
                  </Button>
                  <Button
                    variant="flat"
                    startContent={<Icon icon="lucide:message-circle" />}
                    className="justify-start"
                  >
                    Message Players
                  </Button>
                  <Button
                    variant="flat"
                    startContent={<Icon icon="lucide:share" />}
                    className="justify-start"
                  >
                    Share Profile
                  </Button>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ScoutDashboard;