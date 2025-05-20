import React from "react";
import { motion } from "framer-motion";
import { Card, CardBody, CardHeader, Button } from "@heroui/react";
import { Icon } from "@iconify/react";
import { useUser } from "../../context/user-context";

// Components
import PlayerCard from "../../components/common/player-card";
import PlayerDiscoveryFilter from "../../components/scout/player-discovery-filter";

const ScoutDiscover: React.FC = () => {
  const { user, addXp } = useUser();
  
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
    },
    {
      id: "p5",
      name: "Tunde Bakare",
      position: "Forward",
      team: "Ibadan FC",
      rating: 7.9,
      avatar: "https://img.heroui.chat/image/avatar?w=200&h=200&u=105",
      verified: true,
      stats: {
        goals: 9,
        assists: 4,
        matches: 16
      }
    },
    {
      id: "p6",
      name: "Chisom Eze",
      position: "Midfielder",
      team: "Port Harcourt City",
      rating: 7.7,
      avatar: "https://img.heroui.chat/image/avatar?w=200&h=200&u=106",
      verified: false,
      stats: {
        goals: 3,
        assists: 8,
        matches: 17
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
            <h1 className="text-2xl font-bold">Discover Players</h1>
            <p className="text-default-500">Find and evaluate football talent across Nigeria</p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="flat"
              color="primary"
              startContent={<Icon icon="lucide:sliders" />}
            >
              Advanced Filters
            </Button>
            <Button
              color="primary"
              startContent={<Icon icon="lucide:save" />}
            >
              Save Search
            </Button>
          </div>
        </div>
      </motion.div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <PlayerDiscoveryFilter 
            onApplyFilters={handleApplyFilters}
            onResetFilters={handleResetFilters}
          />
          
          <Card className="border border-divider mt-6">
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
        </div>
        
        <div className="lg:col-span-2">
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
          
          <Card className="border border-divider mt-6">
            <CardHeader className="flex justify-between items-center">
              <div>
                <h3 className="text-lg font-semibold">Trending Players</h3>
                <p className="text-default-500 text-sm">Players with recent outstanding performances</p>
              </div>
            </CardHeader>
            <CardBody>
              <div className="flex flex-col gap-3">
                {recommendedPlayers.slice(0, 3).map((player, index) => (
                  <div key={player.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-default-50">
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-white text-sm">
                        {index + 1}
                      </div>
                      {player.verified ? (
                        <Badge
                          content={
                            <div className="flex h-3 w-3 items-center justify-center">
                              <Icon icon="lucide:check" className="text-white text-xs" />
                            </div>
                          }
                          color="primary"
                          placement="bottom-right"
                          shape="circle"
                        >
                          <Avatar
                            src={player.avatar}
                            size="sm"
                          />
                        </Badge>
                      ) : (
                        <Avatar
                          src={player.avatar}
                          size="sm"
                        />
                      )}
                      <div>
                        <h4 className="font-medium">{player.name}</h4>
                        <div className="flex items-center gap-1 text-default-500 text-xs">
                          <span>{player.position}</span>
                          <span>•</span>
                          <span>{player.team}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex flex-col items-center">
                        <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                          <span className="font-bold text-white text-xs">{player.rating}</span>
                        </div>
                        <span className="text-xs text-default-500">Rating</span>
                      </div>
                      <Button
                        isIconOnly
                        size="sm"
                        variant="flat"
                        onPress={() => handleAddToWatchlist(player.id)}
                      >
                        <Icon icon="lucide:bookmark-plus" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ScoutDiscover;