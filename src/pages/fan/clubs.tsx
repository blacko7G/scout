import React from "react";
import { motion } from "framer-motion";
import { Card, CardBody, CardHeader, Button, Avatar, Badge, Tabs, Tab, Input } from "@heroui/react";
import { Icon } from "@iconify/react";
import { useUser } from "../../context/user-context";

const FanClubs: React.FC = () => {
  const { user, addXp } = useUser();
  const [activeTab, setActiveTab] = React.useState("discover");
  
  // Mock data
  const popularClubs = [
    {
      id: "c1",
      name: "Lagos FC Supporters",
      logo: "https://img.heroui.chat/image/sports?w=100&h=100&u=401",
      members: 1250,
      description: "Official fan club for Lagos FC. Join us for match discussions, watch parties, and more!",
      isOfficial: true,
      joined: false
    },
    {
      id: "c2",
      name: "Abuja United Ultras",
      logo: "https://img.heroui.chat/image/sports?w=100&h=100&u=402",
      members: 850,
      description: "Passionate supporters of Abuja United. We live and breathe football!",
      isOfficial: true,
      joined: false
    },
    {
      id: "c3",
      name: "Nigerian Football Tactics",
      logo: "https://img.heroui.chat/image/sports?w=100&h=100&u=403",
      members: 620,
      description: "A community focused on analyzing Nigerian football tactics and strategies.",
      isOfficial: false,
      joined: true
    },
    {
      id: "c4",
      name: "Future Eagles",
      logo: "https://img.heroui.chat/image/sports?w=100&h=100&u=404",
      members: 780,
      description: "Supporting young Nigerian talent and following youth development.",
      isOfficial: false,
      joined: false
    }
  ];
  
  const myClubs = popularClubs.filter(club => club.joined);
  
  const discussions = [
    {
      id: "d1",
      title: "Match Analysis: Lagos FC vs Abuja United",
      author: "Chidi Okonkwo",
      authorAvatar: "https://img.heroui.chat/image/avatar?w=200&h=200&u=301",
      club: "Nigerian Football Tactics",
      time: "2 hours ago",
      comments: 24,
      likes: 42
    },
    {
      id: "d2",
      title: "Youth Prospects to Watch This Season",
      author: "Amina Bello",
      authorAvatar: "https://img.heroui.chat/image/avatar?w=200&h=200&u=302",
      club: "Future Eagles",
      time: "Yesterday",
      comments: 18,
      likes: 36
    },
    {
      id: "d3",
      title: "Tactical Breakdown: 4-3-3 vs 3-5-2",
      author: "Tunde Bakare",
      authorAvatar: "https://img.heroui.chat/image/avatar?w=200&h=200&u=303",
      club: "Nigerian Football Tactics",
      time: "2 days ago",
      comments: 31,
      likes: 57
    }
  ];
  
  const events = [
    {
      id: "e1",
      title: "Lagos FC Watch Party",
      club: "Lagos FC Supporters",
      date: "Saturday, 19:00",
      location: "Fans Arena, Lagos",
      attendees: 45,
      maxAttendees: 50
    },
    {
      id: "e2",
      title: "Tactical Discussion: Nigerian Football",
      club: "Nigerian Football Tactics",
      date: "Sunday, 16:00",
      location: "Virtual (Zoom)",
      attendees: 28,
      maxAttendees: 100
    }
  ];
  
  // Event handlers
  const handleJoinClub = (clubId: string) => {
    console.log("Join club:", clubId);
    addXp(20);
  };
  
  const handleLeaveClub = (clubId: string) => {
    console.log("Leave club:", clubId);
  };
  
  const handleCreateClub = () => {
    console.log("Create club");
  };
  
  const handleViewDiscussion = (discussionId: string) => {
    console.log("View discussion:", discussionId);
    addXp(5);
  };
  
  const handleAttendEvent = (eventId: string) => {
    console.log("Attend event:", eventId);
    addXp(10);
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
            <h1 className="text-2xl font-bold">Fan Clubs</h1>
            <p className="text-default-500">Connect with other football enthusiasts</p>
          </div>
          <Button
            color="primary"
            startContent={<Icon icon="lucide:plus" />}
            onPress={handleCreateClub}
          >
            Create Club
          </Button>
        </div>
      </motion.div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Tabs 
            aria-label="Fan Clubs Tabs" 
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
                  <Icon icon="lucide:compass" />
                  <span>Discover Clubs</span>
                </div>
              }
            >
              <div className="mt-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold">Popular Fan Clubs</h3>
                  <Input
                    placeholder="Search clubs..."
                    startContent={<Icon icon="lucide:search" className="text-default-400" />}
                    className="w-full max-w-xs"
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {popularClubs.map((club) => (
                    <Card key={club.id} className="border border-divider">
                      <CardBody>
                        <div className="flex flex-col gap-4">
                          <div className="flex justify-between items-start">
                            <div className="flex gap-3">
                              <img 
                                src={club.logo} 
                                alt={club.name} 
                                className="w-12 h-12 rounded-full object-cover"
                              />
                              <div>
                                <div className="flex items-center gap-2">
                                  <h3 className="font-semibold">{club.name}</h3>
                                  {club.isOfficial && (
                                    <Badge color="primary" variant="flat" size="sm">Official</Badge>
                                  )}
                                </div>
                                <p className="text-xs text-default-500">{club.members} members</p>
                              </div>
                            </div>
                          </div>
                          
                          <p className="text-sm text-default-500">{club.description}</p>
                          
                          <Button
                            color={club.joined ? "default" : "primary"}
                            variant={club.joined ? "flat" : "solid"}
                            startContent={<Icon icon={club.joined ? "lucide:log-out" : "lucide:user-plus"} />}
                            onPress={() => club.joined ? handleLeaveClub(club.id) : handleJoinClub(club.id)}
                            className="w-full"
                          >
                            {club.joined ? "Leave Club" : "Join Club"}
                          </Button>
                        </div>
                      </CardBody>
                    </Card>
                  ))}
                </div>
              </div>
            </Tab>
            
            <Tab
              key="my-clubs"
              title={
                <div className="flex items-center gap-2">
                  <Icon icon="lucide:users" />
                  <span>My Clubs</span>
                </div>
              }
            >
              <div className="mt-6">
                {myClubs.length > 0 ? (
                  <div className="grid grid-cols-1 gap-6">
                    {myClubs.map((club) => (
                      <Card key={club.id} className="border border-divider">
                        <CardHeader className="flex justify-between items-center">
                          <div className="flex gap-3">
                            <img 
                              src={club.logo} 
                              alt={club.name} 
                              className="w-12 h-12 rounded-full object-cover"
                            />
                            <div>
                              <div className="flex items-center gap-2">
                                <h3 className="font-semibold">{club.name}</h3>
                                {club.isOfficial && (
                                  <Badge color="primary" variant="flat" size="sm">Official</Badge>
                                )}
                              </div>
                              <p className="text-xs text-default-500">{club.members} members</p>
                            </div>
                          </div>
                          <Button
                            color="danger"
                            variant="flat"
                            size="sm"
                            startContent={<Icon icon="lucide:log-out" />}
                            onPress={() => handleLeaveClub(club.id)}
                          >
                            Leave
                          </Button>
                        </CardHeader>
                        
                        <CardBody>
                          <div className="flex flex-col gap-4">
                            <div>
                              <h4 className="font-medium mb-2">Recent Discussions</h4>
                              <div className="flex flex-col gap-3">
                                {discussions
                                  .filter(discussion => discussion.club === club.name)
                                  .map((discussion) => (
                                    <div 
                                      key={discussion.id} 
                                      className="p-3 rounded-lg bg-default-50 cursor-pointer hover:bg-default-100"
                                      onClick={() => handleViewDiscussion(discussion.id)}
                                    >
                                      <h5 className="font-medium">{discussion.title}</h5>
                                      <div className="flex items-center gap-2 mt-2">
                                        <Avatar src={discussion.authorAvatar} size="sm" />
                                        <span className="text-xs">{discussion.author}</span>
                                        <span className="text-xs text-default-500">• {discussion.time}</span>
                                      </div>
                                      <div className="flex items-center gap-3 mt-2 text-xs text-default-500">
                                        <div className="flex items-center gap-1">
                                          <Icon icon="lucide:message-circle" size={14} />
                                          <span>{discussion.comments}</span>
                                        </div>
                                        <div className="flex items-center gap-1">
                                          <Icon icon="lucide:heart" size={14} />
                                          <span>{discussion.likes}</span>
                                        </div>
                                      </div>
                                    </div>
                                  ))}
                              </div>
                            </div>
                            
                            <div className="flex justify-between">
                              <Button
                                variant="flat"
                                color="primary"
                                startContent={<Icon icon="lucide:message-square-plus" />}
                              >
                                New Discussion
                              </Button>
                              <Button
                                variant="flat"
                                endContent={<Icon icon="lucide:chevron-right" />}
                              >
                                View All
                              </Button>
                            </div>
                          </div>
                        </CardBody>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-12">
                    <Icon icon="lucide:users" className="text-6xl text-default-300 mb-4" />
                    <h3 className="text-xl font-semibold mb-2">No Clubs Joined Yet</h3>
                    <p className="text-default-500 mb-6 text-center max-w-md">
                      Join fan clubs to connect with other football enthusiasts and participate in discussions.
                    </p>
                    <Button 
                      color="primary"
                      onPress={() => setActiveTab("discover")}
                      startContent={<Icon icon="lucide:compass" />}
                    >
                      Discover Clubs
                    </Button>
                  </div>
                )}
              </div>
            </Tab>
            
            <Tab
              key="events"
              title={
                <div className="flex items-center gap-2">
                  <Icon icon="lucide:calendar" />
                  <span>Events</span>
                </div>
              }
            >
              <div className="mt-6">
                <h3 className="text-lg font-semibold mb-4">Upcoming Events</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {events.map((event) => (
                    <Card key={event.id} className="border border-divider">
                      <CardBody>
                        <div className="flex flex-col gap-4">
                          <div>
                            <h4 className="font-semibold">{event.title}</h4>
                            <p className="text-sm text-default-500">By {event.club}</p>
                          </div>
                          
                          <div className="flex flex-col gap-2">
                            <div className="flex items-center gap-2">
                              <Icon icon="lucide:calendar" className="text-default-500" size={16} />
                              <span className="text-sm">{event.date}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Icon icon="lucide:map-pin" className="text-default-500" size={16} />
                              <span className="text-sm">{event.location}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Icon icon="lucide:users" className="text-default-500" size={16} />
                              <span className="text-sm">{event.attendees}/{event.maxAttendees} attending</span>
                            </div>
                          </div>
                          
                          <div className="w-full bg-default-100 rounded-full h-2 mb-1">
                            <div 
                              className="bg-primary h-2 rounded-full" 
                              style={{ width: `${(event.attendees / event.maxAttendees) * 100}%` }}
                            ></div>
                          </div>
                          
                          <Button
                            color="primary"
                            className="w-full"
                            startContent={<Icon icon="lucide:calendar-plus" />}
                            onPress={() => handleAttendEvent(event.id)}
                          >
                            Attend Event
                          </Button>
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
                        <h3 className="text-lg font-semibold mb-2">Create Event</h3>
                        <p className="text-default-500 text-sm text-center mb-4">
                          Organize a watch party or discussion for your fan club
                        </p>
                        <Button 
                          color="primary"
                          startContent={<Icon icon="lucide:plus" />}
                        >
                          Create Event
                        </Button>
                      </div>
                    </CardBody>
                  </Card>
                </div>
              </div>
            </Tab>
            
            <Tab
              key="create"
              title={
                <div className="flex items-center gap-2">
                  <Icon icon="lucide:plus" />
                  <span>Create Club</span>
                </div>
              }
            >
              <div className="mt-6">
                <Card className="border border-divider">
                  <CardHeader>
                    <h3 className="text-lg font-semibold">Create a New Fan Club</h3>
                  </CardHeader>
                  <CardBody>
                    <div className="flex flex-col gap-4">
                      <Input
                        label="Club Name"
                        placeholder="Enter club name"
                        startContent={<Icon icon="lucide:users" className="text-default-400" />}
                      />
                      
                      <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium">Club Logo</label>
                        <div className="border-2 border-dashed border-divider rounded-lg p-6 flex flex-col items-center justify-center">
                          <div className="w-16 h-16 rounded-full bg-default-100 flex items-center justify-center mb-4">
                            <Icon icon="lucide:image" className="text-default-500 text-2xl" />
                          </div>
                          <p className="text-sm text-default-500 mb-2">Drag & drop or click to upload</p>
                          <Button 
                            size="sm"
                            variant="flat"
                          >
                            Select Image
                          </Button>
                        </div>
                      </div>
                      
                      <Input
                        label="Description"
                        placeholder="Describe your fan club"
                        startContent={<Icon icon="lucide:file-text" className="text-default-400" />}
                      />
                      
                      <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium">Club Type</label>
                        <div className="flex gap-4">
                          <div className="flex items-center gap-2">
                            <input type="radio" name="clubType" id="team" defaultChecked />
                            <label htmlFor="team">Team Supporters</label>
                          </div>
                          <div className="flex items-center gap-2">
                            <input type="radio" name="clubType" id="discussion" />
                            <label htmlFor="discussion">Discussion Group</label>
                          </div>
                          <div className="flex items-center gap-2">
                            <input type="radio" name="clubType" id="other" />
                            <label htmlFor="other">Other</label>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium">Privacy</label>
                        <div className="flex gap-4">
                          <div className="flex items-center gap-2">
                            <input type="radio" name="privacy" id="public" defaultChecked />
                            <label htmlFor="public">Public</label>
                          </div>
                          <div className="flex items-center gap-2">
                            <input type="radio" name="privacy" id="private" />
                            <label htmlFor="private">Private</label>
                          </div>
                        </div>
                      </div>
                      
                      <Button
                        color="primary"
                        className="w-full mt-2"
                        startContent={<Icon icon="lucide:users" />}
                        onPress={handleCreateClub}
                      >
                        Create Fan Club
                      </Button>
                    </div>
                  </CardBody>
                </Card>
              </div>
            </Tab>
          </Tabs>
        </div>
        
        <div className="flex flex-col gap-6">
          <Card className="border border-divider">
            <CardHeader>
              <h3 className="text-lg font-semibold">Popular Discussions</h3>
            </CardHeader>
            <CardBody>
              <div className="flex flex-col gap-3">
                {discussions.map((discussion) => (
                  <div 
                    key={discussion.id} 
                    className="p-3 rounded-lg bg-default-50 cursor-pointer hover:bg-default-100"
                    onClick={() => handleViewDiscussion(discussion.id)}
                  >
                    <h5 className="font-medium">{discussion.title}</h5>
                    <div className="flex items-center gap-2 mt-2">
                      <Avatar src={discussion.authorAvatar} size="sm" />
                      <span className="text-xs">{discussion.author}</span>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs text-default-500">{discussion.club}</span>
                      <div className="flex items-center gap-3 text-xs text-default-500">
                        <div className="flex items-center gap-1">
                          <Icon icon="lucide:message-circle" size={14} />
                          <span>{discussion.comments}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Icon icon="lucide:heart" size={14} />
                          <span>{discussion.likes}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <Button 
                variant="flat" 
                color="primary"
                className="w-full mt-4"
                endContent={<Icon icon="lucide:chevron-right" />}
              >
                View All Discussions
              </Button>
            </CardBody>
          </Card>
          
          <Card className="border border-divider">
            <CardHeader>
              <h3 className="text-lg font-semibold">Fan Club Benefits</h3>
            </CardHeader>
            <CardBody>
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <Icon icon="lucide:users" className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium">Connect with Fans</h4>
                    <p className="text-xs text-default-500">Meet other passionate football supporters</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <Icon icon="lucide:message-circle" className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium">Engage in Discussions</h4>
                    <p className="text-xs text-default-500">Share opinions and insights about the game</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <Icon icon="lucide:calendar" className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium">Attend Events</h4>
                    <p className="text-xs text-default-500">Join watch parties and meetups</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <Icon icon="lucide:trophy" className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium">Earn Rewards</h4>
                    <p className="text-xs text-default-500">Get XP and NaijaCoins for participation</p>
                  </div>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default FanClubs;