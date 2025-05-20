import React from "react";
import { motion } from "framer-motion";
import { Card, CardBody, CardHeader, Button, Avatar, Badge, Tabs, Tab, Progress } from "@heroui/react";
import { Icon } from "@iconify/react";
import { useUser } from "../../context/user-context";

const PlayerProfile: React.FC = () => {
  const { user } = useUser();
  const [activeTab, setActiveTab] = React.useState("overview");
  
  // Mock data
  const playerStats = {
    matches: 24,
    goals: 12,
    assists: 8,
    minutesPlayed: 1850,
    yellowCards: 3,
    redCards: 0,
    passAccuracy: 87,
    shotAccuracy: 65,
    tacklesWon: 42,
    duelsWon: 118
  };
  
  const skills = [
    { name: "Pace", value: 85 },
    { name: "Shooting", value: 78 },
    { name: "Passing", value: 82 },
    { name: "Dribbling", value: 88 },
    { name: "Defending", value: 65 },
    { name: "Physical", value: 75 }
  ];
  
  const achievements = [
    { title: "Top Scorer", description: "Lagos Youth League 2023", date: "2023-12-10", icon: "lucide:trophy" },
    { title: "Player of the Month", description: "November 2023", date: "2023-11-30", icon: "lucide:award" },
    { title: "Most Assists", description: "Regional Tournament", date: "2023-08-15", icon: "lucide:star" }
  ];
  
  const recentMatches = [
    { 
      opponent: "Abuja United", 
      date: "2024-05-15", 
      result: "Win (3-1)",
      goals: 1,
      assists: 1,
      minutesPlayed: 90,
      rating: 8.2
    },
    { 
      opponent: "Kano Stars", 
      date: "2024-05-08", 
      result: "Draw (2-2)",
      goals: 0,
      assists: 2,
      minutesPlayed: 90,
      rating: 7.8
    },
    { 
      opponent: "Enugu Rangers", 
      date: "2024-05-01", 
      result: "Loss (0-1)",
      goals: 0,
      assists: 0,
      minutesPlayed: 75,
      rating: 6.5
    }
  ];
  
  if (!user) return null;
  
  return (
    <div className="flex flex-col gap-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Card className="border border-divider">
          <CardBody>
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex flex-col items-center md:items-start gap-4">
                {user.verified ? (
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
                      src={user.avatar}
                      className="w-24 h-24 md:w-32 md:h-32"
                    />
                  </Badge>
                ) : (
                  <Avatar
                    src={user.avatar}
                    className="w-24 h-24 md:w-32 md:h-32"
                  />
                )}
                
                <div className="flex flex-col items-center md:items-start">
                  <h1 className="text-2xl font-bold">{user.name}</h1>
                  <div className="flex items-center gap-1 text-default-500">
                    <span>{user.stats.position}</span>
                    <span>•</span>
                    <span>{user.stats.team}</span>
                  </div>
                  
                  <div className="flex items-center gap-2 mt-2">
                    <div className="flex items-center gap-1">
                      <Icon icon="lucide:star" className="text-warning" />
                      <span className="font-semibold">{user.stats.rating}</span>
                    </div>
                    <span className="text-xs text-default-500">Player Rating</span>
                  </div>
                </div>
              </div>
              
              <div className="flex-grow">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="flex flex-col items-center p-3 rounded-lg bg-default-50">
                    <div className="text-3xl font-bold text-primary">{playerStats.matches}</div>
                    <div className="text-sm text-default-500">Matches</div>
                  </div>
                  <div className="flex flex-col items-center p-3 rounded-lg bg-default-50">
                    <div className="text-3xl font-bold text-primary">{playerStats.goals}</div>
                    <div className="text-sm text-default-500">Goals</div>
                  </div>
                  <div className="flex flex-col items-center p-3 rounded-lg bg-default-50">
                    <div className="text-3xl font-bold text-primary">{playerStats.assists}</div>
                    <div className="text-sm text-default-500">Assists</div>
                  </div>
                  <div className="flex flex-col items-center p-3 rounded-lg bg-default-50">
                    <div className="text-3xl font-bold text-primary">{Math.floor(playerStats.minutesPlayed / 90)}</div>
                    <div className="text-sm text-default-500">Full Games</div>
                  </div>
                </div>
                
                <div className="flex flex-col md:flex-row justify-between mt-4 gap-4">
                  <div className="flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold">
                      {user.stats.level}
                    </div>
                    <div className="w-32 h-2 bg-default-100 rounded-full overflow-hidden">
                      <div 
                        className="xp-progress-bar" 
                        style={{ width: `${(user.stats.xp || 0) % 1000 / 10}%` }}
                      ></div>
                    </div>
                    <span className="text-xs">{user.stats.xp} XP</span>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button
                      variant="flat"
                      color="primary"
                      startContent={<Icon icon="lucide:edit" />}
                    >
                      Edit Profile
                    </Button>
                    <Button
                      color="primary"
                      startContent={<Icon icon="lucide:share" />}
                    >
                      Share Profile
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </CardBody>
        </Card>
      </motion.div>
      
      <Tabs 
        aria-label="Player Profile Tabs" 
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
          key="overview"
          title={
            <div className="flex items-center gap-2">
              <Icon icon="lucide:layout-dashboard" />
              <span>Overview</span>
            </div>
          }
        >
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
              <Card className="border border-divider">
                <CardHeader>
                  <h3 className="text-lg font-semibold">Player Bio</h3>
                </CardHeader>
                <CardBody>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-medium mb-2">About</h4>
                      <p className="text-default-500 text-sm">
                        Alex Iwobi is a talented midfielder known for his technical skills and vision on the field.
                        He has been playing for Lagos FC since 2022 and has quickly become a key player in the team.
                        With excellent passing ability and good tactical awareness, Alex continues to develop his game
                        and aims to reach the highest level of professional football.
                      </p>
                      
                      <h4 className="font-medium mt-4 mb-2">Playing Style</h4>
                      <p className="text-default-500 text-sm">
                        A creative midfielder with excellent ball control and passing range. Comfortable in possession
                        and able to operate in tight spaces. Good at finding space between the lines and creating
                        opportunities for teammates.
                      </p>
                    </div>
                    
                    <div>
                      <h4 className="font-medium mb-2">Personal Information</h4>
                      <div className="flex flex-col gap-3">
                        <div className="flex justify-between">
                          <span className="text-default-500">Full Name</span>
                          <span className="font-medium">Alex Chukwuemeka Iwobi</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-default-500">Age</span>
                          <span className="font-medium">19</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-default-500">Height</span>
                          <span className="font-medium">180 cm</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-default-500">Weight</span>
                          <span className="font-medium">75 kg</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-default-500">Preferred Foot</span>
                          <span className="font-medium">Right</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-default-500">Position</span>
                          <span className="font-medium">Midfielder</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-default-500">Current Team</span>
                          <span className="font-medium">Lagos FC</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardBody>
              </Card>
              
              <Card className="border border-divider mt-6">
                <CardHeader>
                  <h3 className="text-lg font-semibold">Recent Matches</h3>
                </CardHeader>
                <CardBody>
                  <div className="flex flex-col gap-4">
                    {recentMatches.map((match, index) => (
                      <div key={index} className="flex flex-col md:flex-row justify-between p-3 rounded-lg bg-default-50">
                        <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-6">
                          <div>
                            <div className="font-medium">vs {match.opponent}</div>
                            <div className="text-xs text-default-500">{new Date(match.date).toLocaleDateString()}</div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge 
                              color={
                                match.result.includes("Win") ? "success" : 
                                match.result.includes("Draw") ? "warning" : 
                                "danger"
                              }
                            >
                              {match.result}
                            </Badge>
                            <span className="text-sm">{match.minutesPlayed} mins</span>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-4 mt-2 md:mt-0">
                          <div className="flex flex-col items-center">
                            <div className="text-lg font-bold">{match.goals}</div>
                            <div className="text-xs text-default-500">Goals</div>
                          </div>
                          <div className="flex flex-col items-center">
                            <div className="text-lg font-bold">{match.assists}</div>
                            <div className="text-xs text-default-500">Assists</div>
                          </div>
                          <div className="flex flex-col items-center">
                            <div className="text-lg font-bold">{match.rating}</div>
                            <div className="text-xs text-default-500">Rating</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardBody>
              </Card>
            </div>
            
            <div className="flex flex-col gap-6">
              <Card className="border border-divider">
                <CardHeader>
                  <h3 className="text-lg font-semibold">Skills</h3>
                </CardHeader>
                <CardBody>
                  <div className="flex flex-col gap-4">
                    {skills.map((skill, index) => (
                      <div key={index}>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm">{skill.name}</span>
                          <span className="text-sm font-medium">{skill.value}/100</span>
                        </div>
                        <Progress 
                          value={skill.value} 
                          color="primary"
                          size="sm"
                          className="mb-2"
                        />
                      </div>
                    ))}
                  </div>
                </CardBody>
              </Card>
              
              <Card className="border border-divider">
                <CardHeader>
                  <h3 className="text-lg font-semibold">Achievements</h3>
                </CardHeader>
                <CardBody>
                  <div className="flex flex-col gap-4">
                    {achievements.map((achievement, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                          <Icon icon={achievement.icon} className="text-primary" />
                        </div>
                        <div>
                          <div className="font-medium">{achievement.title}</div>
                          <div className="text-sm text-default-500">{achievement.description}</div>
                          <div className="text-xs text-default-400 mt-1">{new Date(achievement.date).toLocaleDateString()}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardBody>
              </Card>
              
              <Card className="border border-divider">
                <CardHeader>
                  <h3 className="text-lg font-semibold">Contact</h3>
                </CardHeader>
                <CardBody>
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                        <Icon icon="lucide:mail" className="text-primary" size={16} />
                      </div>
                      <div>
                        <div className="text-xs text-default-500">Email</div>
                        <div className="font-medium">{user.email}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                        <Icon icon="lucide:phone" className="text-primary" size={16} />
                      </div>
                      <div>
                        <div className="text-xs text-default-500">Phone</div>
                        <div className="font-medium">+234 801 234 5678</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                        <Icon icon="lucide:map-pin" className="text-primary" size={16} />
                      </div>
                      <div>
                        <div className="text-xs text-default-500">Location</div>
                        <div className="font-medium">Lagos, Nigeria</div>
                      </div>
                    </div>
                  </div>
                  
                  <Button
                    color="primary"
                    variant="flat"
                    className="w-full mt-4"
                    startContent={<Icon icon="lucide:message-square" />}
                  >
                    Send Message
                  </Button>
                </CardBody>
              </Card>
            </div>
          </div>
        </Tab>
        
        <Tab
          key="stats"
          title={
            <div className="flex items-center gap-2">
              <Icon icon="lucide:bar-chart-2" />
              <span>Statistics</span>
            </div>
          }
        >
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border border-divider">
              <CardHeader>
                <h3 className="text-lg font-semibold">Offensive Stats</h3>
              </CardHeader>
              <CardBody>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col items-center p-4 rounded-lg bg-default-50">
                    <div className="text-3xl font-bold text-primary">{playerStats.goals}</div>
                    <div className="text-sm text-default-500">Goals</div>
                  </div>
                  <div className="flex flex-col items-center p-4 rounded-lg bg-default-50">
                    <div className="text-3xl font-bold text-primary">{playerStats.assists}</div>
                    <div className="text-sm text-default-500">Assists</div>
                  </div>
                  <div className="flex flex-col items-center p-4 rounded-lg bg-default-50">
                    <div className="text-3xl font-bold text-primary">{playerStats.shotAccuracy}%</div>
                    <div className="text-sm text-default-500">Shot Accuracy</div>
                  </div>
                  <div className="flex flex-col items-center p-4 rounded-lg bg-default-50">
                    <div className="text-3xl font-bold text-primary">{playerStats.passAccuracy}%</div>
                    <div className="text-sm text-default-500">Pass Accuracy</div>
                  </div>
                </div>
              </CardBody>
            </Card>
            
            <Card className="border border-divider">
              <CardHeader>
                <h3 className="text-lg font-semibold">Defensive Stats</h3>
              </CardHeader>
              <CardBody>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col items-center p-4 rounded-lg bg-default-50">
                    <div className="text-3xl font-bold text-primary">{playerStats.tacklesWon}</div>
                    <div className="text-sm text-default-500">Tackles Won</div>
                  </div>
                  <div className="flex flex-col items-center p-4 rounded-lg bg-default-50">
                    <div className="text-3xl font-bold text-primary">{playerStats.duelsWon}</div>
                    <div className="text-sm text-default-500">Duels Won</div>
                  </div>
                  <div className="flex flex-col items-center p-4 rounded-lg bg-default-50">
                    <div className="text-3xl font-bold text-primary">{playerStats.yellowCards}</div>
                    <div className="text-sm text-default-500">Yellow Cards</div>
                  </div>
                  <div className="flex flex-col items-center p-4 rounded-lg bg-default-50">
                    <div className="text-3xl font-bold text-primary">{playerStats.redCards}</div>
                    <div className="text-sm text-default-500">Red Cards</div>
                  </div>
                </div>
              </CardBody>
            </Card>
            
            <Card className="border border-divider md:col-span-2">
              <CardHeader>
                <h3 className="text-lg font-semibold">Skills Radar</h3>
              </CardHeader>
              <CardBody>
                <div className="flex flex-col gap-4">
                  {skills.map((skill, index) => (
                    <div key={index}>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm">{skill.name}</span>
                        <span className="text-sm font-medium">{skill.value}/100</span>
                      </div>
                      <Progress 
                        value={skill.value} 
                        color="primary"
                        size="md"
                        className="mb-2"
                      />
                    </div>
                  ))}
                </div>
              </CardBody>
            </Card>
          </div>
        </Tab>
        
        <Tab
          key="videos"
          title={
            <div className="flex items-center gap-2">
              <Icon icon="lucide:video" />
              <span>Videos</span>
            </div>
          }
        >
          <div className="mt-6 flex flex-col items-center justify-center py-12">
            <Icon icon="lucide:video" className="text-6xl text-default-300 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Videos Coming Soon</h3>
            <p className="text-default-500 mb-6 text-center max-w-md">
              Player videos and highlights will be available here. Check back soon!
            </p>
            <Button 
              color="primary"
              variant="flat"
              startContent={<Icon icon="lucide:upload" />}
            >
              Upload Video
            </Button>
          </div>
        </Tab>
        
        <Tab
          key="achievements"
          title={
            <div className="flex items-center gap-2">
              <Icon icon="lucide:award" />
              <span>Achievements</span>
            </div>
          }
        >
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => (
              <Card key={index} className="border border-divider">
                <CardBody>
                  <div className="flex flex-col items-center text-center gap-4 p-4">
                    <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
                      <Icon icon={achievement.icon} className="text-primary text-2xl" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold">{achievement.title}</h3>
                      <p className="text-default-500">{achievement.description}</p>
                      <p className="text-xs text-default-400 mt-2">{new Date(achievement.date).toLocaleDateString()}</p>
                    </div>
                  </div>
                </CardBody>
              </Card>
            ))}
            
            <Card className="border border-divider border-dashed">
              <CardBody>
                <div className="flex flex-col items-center justify-center h-full p-6">
                  <div className="w-16 h-16 rounded-full bg-default-100 flex items-center justify-center mb-4">
                    <Icon icon="lucide:plus" className="text-default-500 text-2xl" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Add Achievement</h3>
                  <p className="text-default-500 text-sm text-center mb-4">
                    Record your football achievements and milestones
                  </p>
                  <Button 
                    color="primary"
                    startContent={<Icon icon="lucide:plus" />}
                  >
                    Add New
                  </Button>
                </div>
              </CardBody>
            </Card>
          </div>
        </Tab>
      </Tabs>
    </div>
  );
};

export default PlayerProfile;