import React from "react";
import { motion } from "framer-motion";
import { Card, CardBody, CardHeader, Button, Avatar, Badge } from "@heroui/react";
import { Icon } from "@iconify/react";
import { useUser } from "../../context/user-context";

// Components
import PlayerCard from "../../components/common/player-card";

const ScoutWatchlist: React.FC = () => {
  const { user, addXp } = useUser();
  
  // Mock data
  const watchlistPlayers = [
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
      },
      notes: "Excellent finishing, good pace, needs to improve aerial ability",
      dateAdded: "2023-12-15"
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
      },
      notes: "Great vision, excellent passing range, needs to work on defensive positioning",
      dateAdded: "2024-01-05"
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
      },
      notes: "Fast, direct runner, good dribbling skills, needs to improve decision making",
      dateAdded: "2024-02-10"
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
      },
      notes: "Excellent shot-stopper, good distribution, needs to improve command of area",
      dateAdded: "2024-01-22"
    }
  ];
  
  // Event handlers
  const handleViewProfile = (id: string) => {
    console.log("View profile:", id);
    // Add XP for viewing a profile
    addXp(5);
  };
  
  const handleRemoveFromWatchlist = (id: string) => {
    console.log("Remove from watchlist:", id);
  };
  
  const handleAddNote = (id: string) => {
    console.log("Add note for player:", id);
  };
  
  const handleCreateReport = (id: string) => {
    console.log("Create report for player:", id);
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
            <h1 className="text-2xl font-bold">Watchlist</h1>
            <p className="text-default-500">Players you're tracking and monitoring</p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="flat"
              color="primary"
              startContent={<Icon icon="lucide:filter" />}
            >
              Filter
            </Button>
            <Button
              color="primary"
              startContent={<Icon icon="lucide:file-text" />}
            >
              Export List
            </Button>
          </div>
        </div>
      </motion.div>
      
      <Card className="border border-divider">
        <CardHeader className="flex justify-between items-center">
          <div>
            <h3 className="text-lg font-semibold">Tracked Players</h3>
            <p className="text-default-500 text-sm">{watchlistPlayers.length} players on your watchlist</p>
          </div>
        </CardHeader>
        <CardBody>
          {watchlistPlayers.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {watchlistPlayers.map((player) => (
                <Card key={player.id} className="border border-divider">
                  <CardBody>
                    <div className="flex flex-col gap-4">
                      <div className="flex justify-between items-start">
                        <div className="flex gap-3">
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
                                isBordered
                                color="primary"
                                src={player.avatar}
                                className="w-14 h-14"
                              />
                            </Badge>
                          ) : (
                            <Avatar
                              src={player.avatar}
                              className="w-14 h-14"
                            />
                          )}
                          <div>
                            <h3 className="font-semibold text-lg">{player.name}</h3>
                            <div className="flex items-center gap-1 text-default-500 text-sm">
                              <span>{player.position}</span>
                              <span>•</span>
                              <span>{player.team}</span>
                            </div>
                            <div className="text-xs text-default-400 mt-1">
                              Added on {new Date(player.dateAdded).toLocaleDateString()}
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col items-center">
                          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                            <span className="font-bold text-white">{player.rating}</span>
                          </div>
                          <span className="text-xs text-default-500 mt-1">Rating</span>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-2 text-center">
                        <div className="bg-default-50 rounded-md p-2">
                          <div className="font-bold">{player.stats.matches || 0}</div>
                          <div className="text-xs text-default-500">Matches</div>
                        </div>
                        <div className="bg-default-50 rounded-md p-2">
                          <div className="font-bold">{player.stats.goals || 0}</div>
                          <div className="text-xs text-default-500">Goals</div>
                        </div>
                        <div className="bg-default-50 rounded-md p-2">
                          <div className="font-bold">{player.stats.assists || 0}</div>
                          <div className="text-xs text-default-500">Assists</div>
                        </div>
                      </div>
                      
                      <div className="bg-default-50 p-3 rounded-lg">
                        <div className="text-xs text-default-500 mb-1">Notes:</div>
                        <p className="text-sm">{player.notes}</p>
                      </div>
                      
                      <div className="flex justify-between gap-2">
                        <Button 
                          color="primary" 
                          className="flex-1"
                          startContent={<Icon icon="lucide:user" />}
                          onPress={() => handleViewProfile(player.id)}
                        >
                          View Profile
                        </Button>
                        <Button
                          isIconOnly
                          variant="flat"
                          color="danger"
                          onPress={() => handleRemoveFromWatchlist(player.id)}
                        >
                          <Icon icon="lucide:x" />
                        </Button>
                      </div>
                      
                      <div className="flex justify-between gap-2">
                        <Button 
                          variant="flat"
                          className="flex-1"
                          startContent={<Icon icon="lucide:edit" />}
                          onPress={() => handleAddNote(player.id)}
                        >
                          Edit Notes
                        </Button>
                        <Button 
                          variant="flat"
                          className="flex-1"
                          startContent={<Icon icon="lucide:file-plus" />}
                          onPress={() => handleCreateReport(player.id)}
                        >
                          Create Report
                        </Button>
                      </div>
                    </div>
                  </CardBody>
                </Card>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12">
              <Icon icon="lucide:bookmark-x" className="text-6xl text-default-300 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Your Watchlist is Empty</h3>
              <p className="text-default-500 mb-6 text-center max-w-md">
                Start adding players to your watchlist to track their performance and development.
              </p>
              <Button 
                color="primary"
                startContent={<Icon icon="lucide:search" />}
              >
                Discover Players
              </Button>
            </div>
          )}
        </CardBody>
      </Card>
      
      <Card className="border border-divider">
        <CardHeader>
          <h3 className="text-lg font-semibold">Watchlist Categories</h3>
        </CardHeader>
        <CardBody>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="border border-divider">
              <CardBody className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-semibold">High Priority</h4>
                  <div className="w-8 h-8 rounded-full bg-danger flex items-center justify-center">
                    <span className="text-white font-bold">2</span>
                  </div>
                </div>
                <p className="text-sm text-default-500 mb-3">
                  Players requiring immediate attention or evaluation
                </p>
                <Button 
                  variant="flat" 
                  color="danger"
                  size="sm"
                  endContent={<Icon icon="lucide:chevron-right" />}
                  className="w-full"
                >
                  View Players
                </Button>
              </CardBody>
            </Card>
            
            <Card className="border border-divider">
              <CardBody className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-semibold">Potential Signings</h4>
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                    <span className="text-white font-bold">3</span>
                  </div>
                </div>
                <p className="text-sm text-default-500 mb-3">
                  Players being considered for recruitment
                </p>
                <Button 
                  variant="flat" 
                  color="primary"
                  size="sm"
                  endContent={<Icon icon="lucide:chevron-right" />}
                  className="w-full"
                >
                  View Players
                </Button>
              </CardBody>
            </Card>
            
            <Card className="border border-divider">
              <CardBody className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-semibold">Long-term Prospects</h4>
                  <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                    <span className="text-white font-bold">5</span>
                  </div>
                </div>
                <p className="text-sm text-default-500 mb-3">
                  Young talents with future potential
                </p>
                <Button 
                  variant="flat" 
                  color="secondary"
                  size="sm"
                  endContent={<Icon icon="lucide:chevron-right" />}
                  className="w-full"
                >
                  View Players
                </Button>
              </CardBody>
            </Card>
          </div>
        </CardBody>
      </Card>
    </div>
  );
};

export default ScoutWatchlist;