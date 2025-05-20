import React from "react";
import { motion } from "framer-motion";
import { Card, CardBody, CardHeader, Button, Avatar, Badge, Tabs, Tab, Input } from "@heroui/react";
import { Icon } from "@iconify/react";
import { useUser } from "../../context/user-context";

const AcademyCoaches: React.FC = () => {
  const { user, addXp } = useUser();
  const [activeTab, setActiveTab] = React.useState("all");
  
  // Mock data
  const coaches = [
    {
      id: "c1",
      name: "Emmanuel Okocha",
      avatar: "https://img.heroui.chat/image/avatar?w=200&h=200&u=301",
      role: "Head Coach",
      team: "U17 Team",
      experience: "8 years",
      specialization: "Technical Skills",
      qualifications: ["CAF A License", "Former Professional Player"],
      joinDate: "2020-03-15"
    },
    {
      id: "c2",
      name: "Tunde Williams",
      avatar: "https://img.heroui.chat/image/avatar?w=200&h=200&u=302",
      role: "Assistant Coach",
      team: "U15 Team",
      experience: "5 years",
      specialization: "Tactical Development",
      qualifications: ["CAF B License", "Youth Development Certification"],
      joinDate: "2021-06-10"
    },
    {
      id: "c3",
      name: "Chisom Eze",
      avatar: "https://img.heroui.chat/image/avatar?w=200&h=200&u=303",
      role: "Goalkeeper Coach",
      team: "All Teams",
      experience: "6 years",
      specialization: "Goalkeeper Training",
      qualifications: ["Goalkeeper Specialist Certification"],
      joinDate: "2022-01-20"
    },
    {
      id: "c4",
      name: "Fatima Ahmed",
      avatar: "https://img.heroui.chat/image/avatar?w=200&h=200&u=304",
      role: "Fitness Coach",
      team: "All Teams",
      experience: "4 years",
      specialization: "Physical Conditioning",
      qualifications: ["Sports Science Degree", "Strength & Conditioning Certification"],
      joinDate: "2022-08-05"
    }
  ];
  
  // Event handlers
  const handleAddCoach = () => {
    console.log("Add coach");
  };
  
  const handleEditCoach = (coachId: string) => {
    console.log("Edit coach:", coachId);
  };
  
  const handleRemoveCoach = (coachId: string) => {
    console.log("Remove coach:", coachId);
  };
  
  const handleViewCoachProfile = (coachId: string) => {
    console.log("View coach profile:", coachId);
    addXp(5);
  };
  
  const filterCoachesByTeam = (teamFilter: string) => {
    if (teamFilter === "all") {
      return coaches;
    }
    
    return coaches.filter(coach => coach.team === teamFilter || coach.team === "All Teams");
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
            <h1 className="text-2xl font-bold">Coaching Staff</h1>
            <p className="text-default-500">Manage your academy coaches and staff</p>
          </div>
          <Button
            color="primary"
            startContent={<Icon icon="lucide:user-plus" />}
            onPress={handleAddCoach}
          >
            Add Coach
          </Button>
        </div>
      </motion.div>
      
      <Tabs 
        aria-label="Coach Tabs" 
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
          key="all"
          title={
            <div className="flex items-center gap-2">
              <Icon icon="lucide:users" />
              <span>All Coaches</span>
            </div>
          }
        >
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filterCoachesByTeam(activeTab).map((coach) => (
              <Card key={coach.id} className="border border-divider">
                <CardBody>
                  <div className="flex flex-col gap-4">
                    <div className="flex justify-between items-start">
                      <div className="flex gap-3">
                        <Avatar src={coach.avatar} className="w-14 h-14" />
                        <div>
                          <h3 className="font-semibold">{coach.name}</h3>
                          <div className="flex items-center gap-1 text-default-500 text-sm">
                            <span>{coach.role}</span>
                            <span>•</span>
                            <span>{coach.team}</span>
                          </div>
                          <div className="text-xs text-default-400 mt-1">
                            Joined {new Date(coach.joinDate).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2">
                      <div className="bg-default-50 rounded-md p-2">
                        <div className="text-xs text-default-500">Experience</div>
                        <div className="font-medium">{coach.experience}</div>
                      </div>
                      <div className="bg-default-50 rounded-md p-2">
                        <div className="text-xs text-default-500">Specialization</div>
                        <div className="font-medium">{coach.specialization}</div>
                      </div>
                    </div>
                    
                    <div>
                      <div className="text-sm text-default-500 mb-2">Qualifications</div>
                      <div className="flex flex-col gap-1">
                        {coach.qualifications.map((qualification, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <Icon icon="lucide:check-circle" className="text-primary" size={16} />
                            <span className="text-sm">{qualification}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex justify-between gap-2">
                      <Button 
                        color="primary" 
                        variant="flat"
                        className="flex-1"
                        startContent={<Icon icon="lucide:user" />}
                        onPress={() => handleViewCoachProfile(coach.id)}
                      >
                        View Profile
                      </Button>
                      <Button
                        isIconOnly
                        variant="flat"
                        onPress={() => handleEditCoach(coach.id)}
                      >
                        <Icon icon="lucide:edit" />
                      </Button>
                      <Button
                        isIconOnly
                        variant="flat"
                        color="danger"
                        onPress={() => handleRemoveCoach(coach.id)}
                      >
                        <Icon icon="lucide:x" />
                      </Button>
                    </div>
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>
        </Tab>
        
        <Tab
          key="u17"
          title={
            <div className="flex items-center gap-2">
              <Icon icon="lucide:users" />
              <span>U17 Team</span>
            </div>
          }
        >
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filterCoachesByTeam("U17 Team").map((coach) => (
              <Card key={coach.id} className="border border-divider">
                <CardBody>
                  <div className="flex flex-col gap-4">
                    <div className="flex justify-between items-start">
                      <div className="flex gap-3">
                        <Avatar src={coach.avatar} className="w-14 h-14" />
                        <div>
                          <h3 className="font-semibold">{coach.name}</h3>
                          <div className="flex items-center gap-1 text-default-500 text-sm">
                            <span>{coach.role}</span>
                            <span>•</span>
                            <span>{coach.team}</span>
                          </div>
                          <div className="text-xs text-default-400 mt-1">
                            Joined {new Date(coach.joinDate).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2">
                      <div className="bg-default-50 rounded-md p-2">
                        <div className="text-xs text-default-500">Experience</div>
                        <div className="font-medium">{coach.experience}</div>
                      </div>
                      <div className="bg-default-50 rounded-md p-2">
                        <div className="text-xs text-default-500">Specialization</div>
                        <div className="font-medium">{coach.specialization}</div>
                      </div>
                    </div>
                    
                    <div>
                      <div className="text-sm text-default-500 mb-2">Qualifications</div>
                      <div className="flex flex-col gap-1">
                        {coach.qualifications.map((qualification, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <Icon icon="lucide:check-circle" className="text-primary" size={16} />
                            <span className="text-sm">{qualification}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex justify-between gap-2">
                      <Button 
                        color="primary" 
                        variant="flat"
                        className="flex-1"
                        startContent={<Icon icon="lucide:user" />}
                        onPress={() => handleViewCoachProfile(coach.id)}
                      >
                        View Profile
                      </Button>
                      <Button
                        isIconOnly
                        variant="flat"
                        onPress={() => handleEditCoach(coach.id)}
                      >
                        <Icon icon="lucide:edit" />
                      </Button>
                      <Button
                        isIconOnly
                        variant="flat"
                        color="danger"
                        onPress={() => handleRemoveCoach(coach.id)}
                      >
                        <Icon icon="lucide:x" />
                      </Button>
                    </div>
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>
        </Tab>
        
        <Tab
          key="u15"
          title={
            <div className="flex items-center gap-2">
              <Icon icon="lucide:users" />
              <span>U15 Team</span>
            </div>
          }
        >
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filterCoachesByTeam("U15 Team").map((coach) => (
              <Card key={coach.id} className="border border-divider">
                <CardBody>
                  <div className="flex flex-col gap-4">
                    <div className="flex justify-between items-start">
                      <div className="flex gap-3">
                        <Avatar src={coach.avatar} className="w-14 h-14" />
                        <div>
                          <h3 className="font-semibold">{coach.name}</h3>
                          <div className="flex items-center gap-1 text-default-500 text-sm">
                            <span>{coach.role}</span>
                            <span>•</span>
                            <span>{coach.team}</span>
                          </div>
                          <div className="text-xs text-default-400 mt-1">
                            Joined {new Date(coach.joinDate).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2">
                      <div className="bg-default-50 rounded-md p-2">
                        <div className="text-xs text-default-500">Experience</div>
                        <div className="font-medium">{coach.experience}</div>
                      </div>
                      <div className="bg-default-50 rounded-md p-2">
                        <div className="text-xs text-default-500">Specialization</div>
                        <div className="font-medium">{coach.specialization}</div>
                      </div>
                    </div>
                    
                    <div>
                      <div className="text-sm text-default-500 mb-2">Qualifications</div>
                      <div className="flex flex-col gap-1">
                        {coach.qualifications.map((qualification, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <Icon icon="lucide:check-circle" className="text-primary" size={16} />
                            <span className="text-sm">{qualification}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex justify-between gap-2">
                      <Button 
                        color="primary" 
                        variant="flat"
                        className="flex-1"
                        startContent={<Icon icon="lucide:user" />}
                        onPress={() => handleViewCoachProfile(coach.id)}
                      >
                        View Profile
                      </Button>
                      <Button
                        isIconOnly
                        variant="flat"
                        onPress={() => handleEditCoach(coach.id)}
                      >
                        <Icon icon="lucide:edit" />
                      </Button>
                      <Button
                        isIconOnly
                        variant="flat"
                        color="danger"
                        onPress={() => handleRemoveCoach(coach.id)}
                      >
                        <Icon icon="lucide:x" />
                      </Button>
                    </div>
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>
        </Tab>
        
        <Tab
          key="add"
          title={
            <div className="flex items-center gap-2">
              <Icon icon="lucide:plus" />
              <span>Add Coach</span>
            </div>
          }
        >
          <div className="mt-6">
            <Card className="border border-divider">
              <CardHeader>
                <h3 className="text-lg font-semibold">Add New Coach</h3>
              </CardHeader>
              <CardBody>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Full Name"
                    placeholder="Enter coach's full name"
                    startContent={<Icon icon="lucide:user" className="text-default-400" />}
                  />
                  
                  <Input
                    label="Role"
                    placeholder="e.g., Head Coach, Assistant Coach"
                    startContent={<Icon icon="lucide:briefcase" className="text-default-400" />}
                  />
                  
                  <Input
                    label="Team"
                    placeholder="e.g., U17 Team, All Teams"
                    startContent={<Icon icon="lucide:users" className="text-default-400" />}
                  />
                  
                  <Input
                    label="Experience"
                    placeholder="e.g., 5 years"
                    startContent={<Icon icon="lucide:clock" className="text-default-400" />}
                  />
                  
                  <Input
                    label="Specialization"
                    placeholder="e.g., Technical Skills, Tactical Development"
                    startContent={<Icon icon="lucide:award" className="text-default-400" />}
                  />
                  
                  <Input
                    label="Join Date"
                    placeholder="Select join date"
                    type="date"
                    startContent={<Icon icon="lucide:calendar" className="text-default-400" />}
                  />
                  
                  <div className="md:col-span-2">
                    <Input
                      label="Qualifications"
                      placeholder="e.g., CAF A License, Former Professional Player"
                      startContent={<Icon icon="lucide:certificate" className="text-default-400" />}
                    />
                  </div>
                  
                  <div className="md:col-span-2">
                    <Input
                      label="Bio"
                      placeholder="Brief description of the coach's background"
                      startContent={<Icon icon="lucide:file-text" className="text-default-400" />}
                    />
                  </div>
                </div>
                
                <Button
                  color="primary"
                  className="w-full mt-6"
                  startContent={<Icon icon="lucide:user-plus" />}
                  onPress={handleAddCoach}
                >
                  Add Coach
                </Button>
              </CardBody>
            </Card>
          </div>
        </Tab>
      </Tabs>
    </div>
  );
};

export default AcademyCoaches;