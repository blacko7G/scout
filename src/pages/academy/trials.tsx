import React from "react";
import { motion } from "framer-motion";
import { Card, CardBody, CardHeader, Button, Input, Select, SelectItem, Chip, Badge, Tabs, Tab } from "@heroui/react";
import { Icon } from "@iconify/react";
import { useUser } from "../../context/user-context";

const AcademyTrials: React.FC = () => {
  const { user, addXp } = useUser();
  const [activeTab, setActiveTab] = React.useState("active");
  
  // Mock data
  const activeTrials = [
    {
      id: "t1",
      title: "U17 Talent Search",
      date: "June 15, 2024",
      location: "Lagos Stadium",
      positions: ["Midfielder", "Forward"],
      ageRange: "16-19",
      applicantsCount: 24,
      status: "Active"
    },
    {
      id: "t2",
      title: "Goalkeeper Tryouts",
      date: "June 22, 2024",
      location: "Academy Training Ground",
      positions: ["Goalkeeper"],
      ageRange: "14-17",
      applicantsCount: 12,
      status: "Active"
    }
  ];
  
  const pastTrials = [
    {
      id: "t3",
      title: "U15 Development Program",
      date: "April 10, 2024",
      location: "Lagos Stadium",
      positions: ["All Positions"],
      ageRange: "14-15",
      applicantsCount: 45,
      acceptedCount: 12,
      status: "Completed"
    },
    {
      id: "t4",
      title: "Defensive Specialists Search",
      date: "March 22, 2024",
      location: "Academy Training Ground",
      positions: ["Defender", "Defensive Midfielder"],
      ageRange: "16-19",
      applicantsCount: 28,
      acceptedCount: 8,
      status: "Completed"
    }
  ];
  
  const applicants = [
    {
      id: "a1",
      name: "Tunde Bakare",
      avatar: "https://img.heroui.chat/image/avatar?w=200&h=200&u=201",
      position: "Forward",
      age: 16,
      status: "pending",
      rating: 7.8,
      verified: true,
      trialId: "t1"
    },
    {
      id: "a2",
      name: "Chisom Eze",
      avatar: "https://img.heroui.chat/image/avatar?w=200&h=200&u=202",
      position: "Midfielder",
      age: 16,
      status: "shortlisted",
      rating: 8.2,
      verified: true,
      trialId: "t1"
    },
    {
      id: "a3",
      name: "Adamu Ibrahim",
      avatar: "https://img.heroui.chat/image/avatar?w=200&h=200&u=203",
      position: "Defender",
      age: 17,
      status: "pending",
      rating: 7.5,
      verified: false,
      trialId: "t1"
    },
    {
      id: "a4",
      name: "Emeka Obi",
      avatar: "https://img.heroui.chat/image/avatar?w=200&h=200&u=204",
      position: "Goalkeeper",
      age: 18,
      status: "accepted",
      rating: 8.5,
      verified: true,
      trialId: "t2"
    },
    {
      id: "a5",
      name: "Yusuf Mohammed",
      avatar: "https://img.heroui.chat/image/avatar?w=200&h=200&u=205",
      position: "Goalkeeper",
      age: 17,
      status: "pending",
      rating: 7.9,
      verified: false,
      trialId: "t2"
    }
  ];
  
  // Event handlers
  const handleCreateTrial = () => {
    console.log("Create trial");
  };
  
  const handleEditTrial = (trialId: string) => {
    console.log("Edit trial:", trialId);
  };
  
  const handleDeleteTrial = (trialId: string) => {
    console.log("Delete trial:", trialId);
  };
  
  const handleManageApplicant = (applicantId: string, action: string) => {
    console.log("Manage applicant:", { applicantId, action });
    // Add XP for managing applicants
    addXp(10);
  };
  
  const handleFilterApplicants = (trialId: string) => {
    console.log("Filter applicants for trial:", trialId);
    return applicants.filter(applicant => applicant.trialId === trialId);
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
            <h1 className="text-2xl font-bold">Academy Trials</h1>
            <p className="text-default-500">Manage your talent discovery events</p>
          </div>
          <Button
            color="primary"
            startContent={<Icon icon="lucide:plus" />}
            onPress={handleCreateTrial}
          >
            Create New Trial
          </Button>
        </div>
      </motion.div>
      
      <Tabs 
        aria-label="Trial Tabs" 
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
          key="active"
          title={
            <div className="flex items-center gap-2">
              <Icon icon="lucide:activity" />
              <span>Active Trials</span>
            </div>
          }
        >
          <div className="mt-6 grid grid-cols-1 gap-6">
            {activeTrials.map((trial) => (
              <Card key={trial.id} className="border border-divider">
                <CardHeader className="flex justify-between items-center">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-semibold">{trial.title}</h3>
                      <Chip 
                        color="success" 
                        size="sm"
                      >
                        {trial.status}
                      </Chip>
                    </div>
                    <div className="flex items-center gap-4 text-default-500 text-sm mt-1">
                      <div className="flex items-center gap-1">
                        <Icon icon="lucide:calendar" className="text-default-400" />
                        <span>{trial.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Icon icon="lucide:map-pin" className="text-default-400" />
                        <span>{trial.location}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      isIconOnly
                      variant="flat"
                      onPress={() => handleEditTrial(trial.id)}
                    >
                      <Icon icon="lucide:edit" />
                    </Button>
                    <Button
                      isIconOnly
                      variant="flat"
                      color="danger"
                      onPress={() => handleDeleteTrial(trial.id)}
                    >
                      <Icon icon="lucide:trash" />
                    </Button>
                  </div>
                </CardHeader>
                
                <CardBody className="border-t border-divider">
                  <div className="flex flex-col gap-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <div className="text-sm text-default-500">Age Range</div>
                        <div className="font-medium">{trial.ageRange} years</div>
                      </div>
                      <div>
                        <div className="text-sm text-default-500">Positions</div>
                        <div className="flex flex-wrap gap-2 mt-1">
                          {trial.positions.map((position, index) => (
                            <Chip key={index} size="sm" variant="flat" color="primary">
                              {position}
                            </Chip>
                          ))}
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-default-500">Applicants</div>
                        <div className="font-medium">{trial.applicantsCount}</div>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="text-md font-medium mb-3">Recent Applicants</h4>
                      <div className="flex flex-col gap-3">
                        {handleFilterApplicants(trial.id).slice(0, 3).map((applicant) => (
                          <motion.div
                            key={applicant.id}
                            whileHover={{ x: 5 }}
                            transition={{ type: "spring", stiffness: 400, damping: 17 }}
                            className="flex items-center justify-between p-3 rounded-md hover:bg-default-50"
                          >
                            <div className="flex items-center gap-3">
                              {applicant.verified ? (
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
                                  <Avatar src={applicant.avatar} size="sm" />
                                </Badge>
                              ) : (
                                <Avatar src={applicant.avatar} size="sm" />
                              )}
                              <div>
                                <div className="font-medium">{applicant.name}</div>
                                <div className="flex items-center gap-2 text-xs text-default-500">
                                  <span>{applicant.position}</span>
                                  <span>•</span>
                                  <span>{applicant.age} yrs</span>
                                  <span>•</span>
                                  <div className="flex items-center gap-1">
                                    <Icon icon="lucide:star" className="text-warning-400" size={12} />
                                    <span>{applicant.rating}</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                            
                            <div className="flex items-center gap-2">
                              <Chip
                                size="sm"
                                color={
                                  applicant.status === "accepted" ? "success" :
                                  applicant.status === "shortlisted" ? "primary" :
                                  applicant.status === "rejected" ? "danger" : "default"
                                }
                                variant={applicant.status === "pending" ? "bordered" : "solid"}
                              >
                                {applicant.status.charAt(0).toUpperCase() + applicant.status.slice(1)}
                              </Chip>
                              
                              <div className="flex">
                                {applicant.status === "pending" && (
                                  <>
                                    <Button
                                      isIconOnly
                                      size="sm"
                                      variant="light"
                                      color="success"
                                      onPress={() => handleManageApplicant(applicant.id, "accept")}
                                    >
                                      <Icon icon="lucide:check" />
                                    </Button>
                                    <Button
                                      isIconOnly
                                      size="sm"
                                      variant="light"
                                      color="primary"
                                      onPress={() => handleManageApplicant(applicant.id, "shortlist")}
                                    >
                                      <Icon icon="lucide:bookmark" />
                                    </Button>
                                    <Button
                                      isIconOnly
                                      size="sm"
                                      variant="light"
                                      color="danger"
                                      onPress={() => handleManageApplicant(applicant.id, "reject")}
                                    >
                                      <Icon icon="lucide:x" />
                                    </Button>
                                  </>
                                )}
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                      
                      <div className="flex justify-center mt-4">
                        <Button 
                          variant="flat" 
                          color="primary"
                          endContent={<Icon icon="lucide:chevron-right" />}
                        >
                          View All Applicants
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardBody>
              </Card>
            ))}
            
            {activeTrials.length === 0 && (
              <div className="flex flex-col items-center justify-center py-12">
                <Icon icon="lucide:clipboard-plus" className="text-6xl text-default-300 mb-4" />
                <h3 className="text-xl font-semibold mb-2">No Active Trials</h3>
                <p className="text-default-500 mb-6 text-center max-w-md">
                  Create your first trial to start receiving applications from talented players.
                </p>
                <Button 
                  color="primary"
                  startContent={<Icon icon="lucide:plus" />}
                  onPress={handleCreateTrial}
                >
                  Create Trial
                </Button>
              </div>
            )}
          </div>
        </Tab>
        
        <Tab
          key="past"
          title={
            <div className="flex items-center gap-2">
              <Icon icon="lucide:history" />
              <span>Past Trials</span>
            </div>
          }
        >
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            {pastTrials.map((trial) => (
              <Card key={trial.id} className="border border-divider">
                <CardHeader className="flex justify-between items-center">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-semibold">{trial.title}</h3>
                      <Chip 
                        color="default" 
                        size="sm"
                      >
                        {trial.status}
                      </Chip>
                    </div>
                    <div className="flex items-center gap-4 text-default-500 text-sm mt-1">
                      <div className="flex items-center gap-1">
                        <Icon icon="lucide:calendar" className="text-default-400" />
                        <span>{trial.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Icon icon="lucide:map-pin" className="text-default-400" />
                        <span>{trial.location}</span>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                
                <CardBody className="border-t border-divider">
                  <div className="flex flex-col gap-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <div className="text-sm text-default-500">Age Range</div>
                        <div className="font-medium">{trial.ageRange} years</div>
                      </div>
                      <div>
                        <div className="text-sm text-default-500">Positions</div>
                        <div className="flex flex-wrap gap-2 mt-1">
                          {trial.positions.map((position, index) => (
                            <Chip key={index} size="sm" variant="flat" color="primary">
                              {position}
                            </Chip>
                          ))}
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-default-500">Results</div>
                        <div className="font-medium">{trial.acceptedCount} accepted from {trial.applicantsCount} applicants</div>
                      </div>
                    </div>
                    
                    <div className="flex justify-between">
                      <Button 
                        variant="flat" 
                        color="primary"
                        startContent={<Icon icon="lucide:users" />}
                      >
                        View Accepted Players
                      </Button>
                      <Button 
                        variant="flat"
                        startContent={<Icon icon="lucide:file-text" />}
                      >
                        Export Report
                      </Button>
                    </div>
                  </div>
                </CardBody>
              </Card>
            ))}
            
            {pastTrials.length === 0 && (
              <div className="flex flex-col items-center justify-center py-12 col-span-2">
                <Icon icon="lucide:history" className="text-6xl text-default-300 mb-4" />
                <h3 className="text-xl font-semibold mb-2">No Past Trials</h3>
                <p className="text-default-500 mb-6 text-center max-w-md">
                  Your completed trials will appear here.
                </p>
              </div>
            )}
          </div>
        </Tab>
        
        <Tab
          key="create"
          title={
            <div className="flex items-center gap-2">
              <Icon icon="lucide:plus" />
              <span>Create Trial</span>
            </div>
          }
        >
          <div className="mt-6">
            <Card className="border border-divider">
              <CardHeader>
                <h3 className="text-lg font-semibold">Create a New Trial</h3>
              </CardHeader>
              <CardBody>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Trial Title"
                    placeholder="Enter trial title"
                    startContent={<Icon icon="lucide:clipboard" className="text-default-400" />}
                  />
                  
                  <Input
                    label="Location"
                    placeholder="City, Stadium or Venue"
                    startContent={<Icon icon="lucide:map-pin" className="text-default-400" />}
                  />
                  
                  <Input
                    label="Date"
                    placeholder="Select date"
                    type="date"
                    startContent={<Icon icon="lucide:calendar" className="text-default-400" />}
                  />
                  
                  <Input
                    label="Time"
                    placeholder="Select time"
                    type="time"
                    startContent={<Icon icon="lucide:clock" className="text-default-400" />}
                  />
                  
                  <Select
                    label="Age Range"
                    placeholder="Select age range"
                    startContent={<Icon icon="lucide:users" className="text-default-400" />}
                  >
                    <SelectItem key="u13" value="U13">Under 13 (12-13 years)</SelectItem>
                    <SelectItem key="u15" value="U15">Under 15 (14-15 years)</SelectItem>
                    <SelectItem key="u17" value="U17">Under 17 (16-17 years)</SelectItem>
                    <SelectItem key="u19" value="U19">Under 19 (18-19 years)</SelectItem>
                    <SelectItem key="u21" value="U21">Under 21 (19-21 years)</SelectItem>
                  </Select>
                  
                  <Select
                    label="Positions"
                    placeholder="Select positions"
                    selectionMode="multiple"
                    startContent={<Icon icon="lucide:layout" className="text-default-400" />}
                  >
                    <SelectItem key="all" value="All Positions">All Positions</SelectItem>
                    <SelectItem key="goalkeeper" value="Goalkeeper">Goalkeeper</SelectItem>
                    <SelectItem key="defender" value="Defender">Defender</SelectItem>
                    <SelectItem key="midfielder" value="Midfielder">Midfielder</SelectItem>
                    <SelectItem key="forward" value="Forward">Forward</SelectItem>
                  </Select>
                  
                  <Input
                    label="Maximum Applicants"
                    placeholder="e.g., 50"
                    type="number"
                    min={1}
                    startContent={<Icon icon="lucide:users" className="text-default-400" />}
                  />
                  
                  <Select
                    label="Registration Deadline"
                    placeholder="Select deadline"
                    startContent={<Icon icon="lucide:alarm-clock" className="text-default-400" />}
                  >
                    <SelectItem key="1day" value="1day">1 day before</SelectItem>
                    <SelectItem key="3days" value="3days">3 days before</SelectItem>
                    <SelectItem key="1week" value="1week">1 week before</SelectItem>
                    <SelectItem key="2weeks" value="2weeks">2 weeks before</SelectItem>
                  </Select>
                  
                  <div className="md:col-span-2">
                    <Input
                      label="Requirements"
                      placeholder="Any specific requirements or items to bring (e.g., boots, ID)"
                      startContent={<Icon icon="lucide:list-checks" className="text-default-400" />}
                    />
                  </div>
                  
                  <div className="md:col-span-2">
                    <Input
                      label="Description"
                      placeholder="Enter trial description and additional information"
                      startContent={<Icon icon="lucide:file-text" className="text-default-400" />}
                    />
                  </div>
                </div>
                
                <div className="flex gap-2 mt-6">
                  <Button
                    variant="flat"
                    className="flex-1"
                  >
                    Save as Draft
                  </Button>
                  <Button
                    color="primary"
                    className="flex-1"
                    startContent={<Icon icon="lucide:check" />}
                    onPress={handleCreateTrial}
                  >
                    Publish Trial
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

export default AcademyTrials;