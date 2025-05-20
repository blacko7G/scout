import React from "react";
import { motion } from "framer-motion";
import { Card, CardBody, CardHeader, Button, Input, Select, SelectItem, Chip, Badge, Tabs, Tab } from "@heroui/react";
import { Icon } from "@iconify/react";
import { useUser } from "../../context/user-context";

const AcademyRoster: React.FC = () => {
  const { user, addXp } = useUser();
  const [activeTab, setActiveTab] = React.useState("all");
  
  // Mock data
  const teams = [
    {
      id: "team1",
      name: "U17 Team",
      ageGroup: "16-17",
      players: 18,
      coach: "Emmanuel Okocha",
      achievements: ["Lagos Youth Cup 2023", "National Youth Championship Semifinalists"]
    },
    {
      id: "team2",
      name: "U15 Team",
      ageGroup: "14-15",
      players: 22,
      coach: "Tunde Williams",
      achievements: ["Regional Youth Cup Winners"]
    },
    {
      id: "team3",
      name: "U13 Team",
      ageGroup: "12-13",
      players: 20,
      coach: "Chisom Eze",
      achievements: ["Lagos Junior League 3rd Place"]
    }
  ];
  
  const players = [
    {
      id: "p1",
      name: "Tunde Bakare",
      avatar: "https://img.heroui.chat/image/avatar?w=200&h=200&u=201",
      position: "Forward",
      age: 16,
      team: "U17 Team",
      rating: 7.8,
      joinDate: "2022-08-15",
      status: "Active"
    },
    {
      id: "p2",
      name: "Chisom Eze",
      avatar: "https://img.heroui.chat/image/avatar?w=200&h=200&u=202",
      position: "Midfielder",
      age: 16,
      team: "U17 Team",
      rating: 8.2,
      joinDate: "2022-06-10",
      status: "Active"
    },
    {
      id: "p3",
      name: "Adamu Ibrahim",
      avatar: "https://img.heroui.chat/image/avatar?w=200&h=200&u=203",
      position: "Defender",
      age: 17,
      team: "U17 Team",
      rating: 7.5,
      joinDate: "2021-09-05",
      status: "Active"
    },
    {
      id: "p4",
      name: "Emeka Obi",
      avatar: "https://img.heroui.chat/image/avatar?w=200&h=200&u=204",
      position: "Goalkeeper",
      age: 15,
      team: "U15 Team",
      rating: 8.5,
      joinDate: "2022-07-22",
      status: "Active"
    },
    {
      id: "p5",
      name: "Yusuf Mohammed",
      avatar: "https://img.heroui.chat/image/avatar?w=200&h=200&u=205",
      position: "Midfielder",
      age: 14,
      team: "U15 Team",
      rating: 7.9,
      joinDate: "2023-01-15",
      status: "Active"
    },
    {
      id: "p6",
      name: "John Okafor",
      avatar: "https://img.heroui.chat/image/avatar?w=200&h=200&u=206",
      position: "Forward",
      age: 13,
      team: "U13 Team",
      rating: 7.6,
      joinDate: "2023-03-10",
      status: "Active"
    }
  ];
  
  // Event handlers
  const handleAddPlayer = () => {
    console.log("Add player");
  };
  
  const handleAddTeam = () => {
    console.log("Add team");
  };
  
  const handleViewTeam = (teamId: string) => {
    console.log("View team:", teamId);
    setActiveTab(teamId);
  };
  
  const handleEditTeam = (teamId: string) => {
    console.log("Edit team:", teamId);
  };
  
  const handleViewPlayerProfile = (playerId: string) => {
    console.log("View player profile:", playerId);
    addXp(5);
  };
  
  const handleEditPlayer = (playerId: string) => {
    console.log("Edit player:", playerId);
  };
  
  const handleRemovePlayer = (playerId: string) => {
    console.log("Remove player:", playerId);
  };
  
  const filterPlayersByTeam = (teamId: string) => {
    if (teamId === "all") {
      return players;
    }
    
    const team = teams.find(t => t.id === teamId);
    if (!team) return [];
    
    return players.filter(player => player.team === team.name);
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
            <h1 className="text-2xl font-bold">Team Roster</h1>
            <p className="text-default-500">Manage your academy teams and players</p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="flat"
              color="primary"
              startContent={<Icon icon="lucide:users" />}
              onPress={handleAddTeam}
            >
              Add Team
            </Button>
            <Button
              color="primary"
              startContent={<Icon icon="lucide:user-plus" />}
              onPress={handleAddPlayer}
            >
              Add Player
            </Button>
          </div>
        </div>
      </motion.div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {teams.map((team) => (
          <Card key={team.id} className="border border-divider">
            <CardBody>
              <div className="flex flex-col gap-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-lg">{team.name}</h3>
                    <p className="text-default-500 text-sm">{team.ageGroup} years</p>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                      <span className="font-bold text-primary">{team.players}</span>
                    </div>
                    <span className="text-xs text-default-500 mt-1">Players</span>
                  </div>
                </div>
                
                <div>
                  <div className="text-sm text-default-500">Coach</div>
                  <div className="font-medium">{team.coach}</div>
                </div>
                
                <div>
                  <div className="text-sm text-default-500 mb-2">Achievements</div>
                  <div className="flex flex-col gap-1">
                    {team.achievements.map((achievement, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <Icon icon="lucide:trophy" className="text-warning" size={16} />
                        <span className="text-sm">{achievement}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="flex justify-between gap-2">
                  <Button 
                    color="primary" 
                    className="flex-1"
                    startContent={<Icon icon="lucide:users" />}
                    onPress={() => handleViewTeam(team.id)}
                  >
                    View Team
                  </Button>
                  <Button
                    isIconOnly
                    variant="flat"
                    onPress={() => handleEditTeam(team.id)}
                  >
                    <Icon icon="lucide:edit" />
                  </Button>
                </div>
              </div>
            </CardBody>
          </Card>
        ))}
      </div>
      
      <Card className="border border-divider">
        <CardHeader className="flex justify-between items-center">
          <div>
            <h3 className="text-lg font-semibold">Players</h3>
            <p className="text-default-500 text-sm">All registered academy players</p>
          </div>
          <div className="flex gap-2">
            <Select
              label="Filter by Team"
              placeholder="All Teams"
              selectedKeys={new Set([activeTab])}
              onSelectionChange={setActiveTab as any}
              className="w-40"
              size="sm"
            >
              <SelectItem key="all" value="all">All Teams</SelectItem>
              {teams.map((team) => (
                <SelectItem key={team.id} value={team.id}>{team.name}</SelectItem>
              ))}
            </Select>
          </div>
        </CardHeader>
        <CardBody>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filterPlayersByTeam(activeTab).map((player) => (
              <Card key={player.id} className="border border-divider">
                <CardBody>
                  <div className="flex flex-col gap-4">
                    <div className="flex justify-between items-start">
                      <div className="flex gap-3">
                        <Avatar src={player.avatar} className="w-14 h-14" />
                        <div>
                          <h3 className="font-semibold">{player.name}</h3>
                          <div className="flex items-center gap-1 text-default-500 text-sm">
                            <span>{player.position}</span>
                            <span>•</span>
                            <span>{player.team}</span>
                          </div>
                          <div className="text-xs text-default-400 mt-1">
                            Joined {new Date(player.joinDate).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col items-center">
                        <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                          <span className="font-bold text-white text-xs">{player.rating}</span>
                        </div>
                        <span className="text-xs text-default-500 mt-1">Rating</span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2 text-center">
                      <div className="bg-default-50 rounded-md p-2">
                        <div className="font-bold">{player.age}</div>
                        <div className="text-xs text-default-500">Age</div>
                      </div>
                      <div className="bg-default-50 rounded-md p-2">
                        <div className="font-bold">{player.status}</div>
                        <div className="text-xs text-default-500">Status</div>
                      </div>
                    </div>
                    
                    <div className="flex justify-between gap-2">
                      <Button 
                        color="primary" 
                        variant="flat"
                        className="flex-1"
                        startContent={<Icon icon="lucide:user" />}
                        onPress={() => handleViewPlayerProfile(player.id)}
                      >
                        View Profile
                      </Button>
                      <Button
                        isIconOnly
                        variant="flat"
                        onPress={() => handleEditPlayer(player.id)}
                      >
                        <Icon icon="lucide:edit" />
                      </Button>
                      <Button
                        isIconOnly
                        variant="flat"
                        color="danger"
                        onPress={() => handleRemovePlayer(player.id)}
                      >
                        <Icon icon="lucide:x" />
                      </Button>
                    </div>
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>
        </CardBody>
      </Card>
      
      <Card className="border border-divider">
        <CardHeader>
          <h3 className="text-lg font-semibold">Add New Player</h3>
        </CardHeader>
        <CardBody>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Full Name"
              placeholder="Enter player's full name"
              startContent={<Icon icon="lucide:user" className="text-default-400" />}
            />
            
            <Input
              label="Age"
              placeholder="Enter player's age"
              type="number"
              min={12}
              max={21}
              startContent={<Icon icon="lucide:calendar" className="text-default-400" />}
            />
            
            <Select
              label="Position"
              placeholder="Select position"
              startContent={<Icon icon="lucide:layout" className="text-default-400" />}
            >
              <SelectItem key="goalkeeper" value="Goalkeeper">Goalkeeper</SelectItem>
              <SelectItem key="defender" value="Defender">Defender</SelectItem>
              <SelectItem key="midfielder" value="Midfielder">Midfielder</SelectItem>
              <SelectItem key="forward" value="Forward">Forward</SelectItem>
            </Select>
            
            <Select
              label="Team"
              placeholder="Select team"
              startContent={<Icon icon="lucide:users" className="text-default-400" />}
            >
              {teams.map((team) => (
                <SelectItem key={team.id} value={team.name}>{team.name}</SelectItem>
              ))}
            </Select>
            
            <Input
              label="Join Date"
              placeholder="Select join date"
              type="date"
              startContent={<Icon icon="lucide:calendar" className="text-default-400" />}
            />
            
            <Input
              label="Initial Rating"
              placeholder="Enter initial rating (1-10)"
              type="number"
              min={1}
              max={10}
              step={0.1}
              startContent={<Icon icon="lucide:star" className="text-default-400" />}
            />
            
            <div className="md:col-span-2">
              <Input
                label="Notes"
                placeholder="Any additional notes about the player"
                startContent={<Icon icon="lucide:file-text" className="text-default-400" />}
              />
            </div>
          </div>
          
          <Button
            color="primary"
            className="w-full mt-6"
            startContent={<Icon icon="lucide:user-plus" />}
            onPress={handleAddPlayer}
          >
            Add Player
          </Button>
        </CardBody>
      </Card>
      
      <Card className="border border-divider">
        <CardHeader>
          <h3 className="text-lg font-semibold">Add New Team</h3>
        </CardHeader>
        <CardBody>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Team Name"
              placeholder="Enter team name"
              startContent={<Icon icon="lucide:users" className="text-default-400" />}
            />
            
            <Select
              label="Age Group"
              placeholder="Select age group"
              startContent={<Icon icon="lucide:calendar" className="text-default-400" />}
            >
              <SelectItem key="u13" value="12-13">U13 (12-13 years)</SelectItem>
              <SelectItem key="u15" value="14-15">U15 (14-15 years)</SelectItem>
              <SelectItem key="u17" value="16-17">U17 (16-17 years)</SelectItem>
              <SelectItem key="u19" value="18-19">U19 (18-19 years)</SelectItem>
            </Select>
            
            <Input
              label="Coach Name"
              placeholder="Enter coach's name"
              startContent={<Icon icon="lucide:user" className="text-default-400" />}
            />
            
            <Input
              label="Training Schedule"
              placeholder="e.g., Mon, Wed, Fri 4-6 PM"
              startContent={<Icon icon="lucide:clock" className="text-default-400" />}
            />
            
            <div className="md:col-span-2">
              <Input
                label="Team Description"
                placeholder="Brief description of the team"
                startContent={<Icon icon="lucide:file-text" className="text-default-400" />}
              />
            </div>
          </div>
          
          <Button
            color="primary"
            className="w-full mt-6"
            startContent={<Icon icon="lucide:plus" />}
            onPress={handleAddTeam}
          >
            Create Team
          </Button>
        </CardBody>
      </Card>
    </div>
  );
};

export default AcademyRoster;