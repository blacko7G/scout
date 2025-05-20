import React from "react";
import { motion } from "framer-motion";
import { Card, CardBody, CardHeader, Button, Input, Select, SelectItem, Chip, Badge } from "@heroui/react";
import { Icon } from "@iconify/react";
import { useUser } from "../../context/user-context";

const ScoutTrials: React.FC = () => {
  const { user, addXp } = useUser();
  const [activeTab, setActiveTab] = React.useState("upcoming");
  
  // Mock data
  const myTrials = [
    {
      id: "t1",
      title: "Lagos FC Talent Search",
      location: "Lagos, Nigeria",
      date: "June 15, 2024",
      positions: ["Midfielder", "Forward"],
      ageRange: "16-19",
      applicants: 24,
      status: "Active"
    },
    {
      id: "t2",
      title: "Abuja United Scouting Day",
      location: "Abuja, Nigeria",
      date: "June 22, 2024",
      positions: ["Goalkeeper", "Defender"],
      ageRange: "14-17",
      applicants: 12,
      status: "Active"
    },
    {
      id: "t3",
      title: "Port Harcourt Elite Selection",
      location: "Port Harcourt, Nigeria",
      date: "May 10, 2024",
      positions: ["All Positions"],
      ageRange: "17-21",
      applicants: 35,
      status: "Completed"
    }
  ];
  
  const trialApplicants = [
    {
      id: "a1",
      name: "Tunde Bakare",
      avatar: "https://img.heroui.chat/image/avatar?w=200&h=200&u=201",
      position: "Forward",
      age: 16,
      status: "pending",
      rating: 7.8,
      verified: true
    },
    {
      id: "a2",
      name: "Chisom Eze",
      avatar: "https://img.heroui.chat/image/avatar?w=200&h=200&u=202",
      position: "Midfielder",
      age: 16,
      status: "shortlisted",
      rating: 8.2,
      verified: true
    },
    {
      id: "a3",
      name: "Adamu Ibrahim",
      avatar: "https://img.heroui.chat/image/avatar?w=200&h=200&u=203",
      position: "Defender",
      age: 17,
      status: "pending",
      rating: 7.5,
      verified: false
    },
    {
      id: "a4",
      name: "Emeka Obi",
      avatar: "https://img.heroui.chat/image/avatar?w=200&h=200&u=204",
      position: "Goalkeeper",
      age: 18,
      status: "accepted",
      rating: 8.5,
      verified: true
    },
    {
      id: "a5",
      name: "Yusuf Mohammed",
      avatar: "https://img.heroui.chat/image/avatar?w=200&h=200&u=205",
      position: "Goalkeeper",
      age: 17,
      status: "pending",
      rating: 7.9,
      verified: false
    }
  ];
  
  // Event handlers
  const handleCreateTrial = () => {
    console.log("Create trial");
  };
  
  const handleViewApplicants = (trialId: string) => {
    console.log("View applicants for trial:", trialId);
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
            <h1 className="text-2xl font-bold">Trial Management</h1>
            <p className="text-default-500">Create and manage football trials</p>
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
      
      <Card className="border border-divider">
        <CardHeader className="flex justify-between items-center">
          <div>
            <h3 className="text-lg font-semibold">My Trials</h3>
            <p className="text-default-500 text-sm">{myTrials.length} trials created</p>
          </div>
        </CardHeader>
        <CardBody>
          {myTrials.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {myTrials.map((trial) => (
                <Card key={trial.id} className="border border-divider">
                  <CardBody>
                    <div className="flex flex-col gap-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold text-lg">{trial.title}</h3>
                            <Chip 
                              color={trial.status === "Active" ? "success" : "default"} 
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
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <div className="text-sm text-default-500">Age Range</div>
                          <div className="font-medium">{trial.ageRange} years</div>
                        </div>
                        <div>
                          <div className="text-sm text-default-500">Applicants</div>
                          <div className="font-medium">{trial.applicants}</div>
                        </div>
                      </div>
                      
                      <div>
                        <div className="text-sm text-default-500 mb-2">Positions</div>
                        <div className="flex flex-wrap gap-2">
                          {trial.positions.map((position, index) => (
                            <Chip key={index} size="sm" variant="flat" color="primary">
                              {position}
                            </Chip>
                          ))}
                        </div>
                      </div>
                      
                      <div className="flex justify-between gap-2">
                        <Button 
                          color="primary" 
                          className="flex-1"
                          startContent={<Icon icon="lucide:users" />}
                          onPress={() => handleViewApplicants(trial.id)}
                        >
                          View Applicants
                        </Button>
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
                    </div>
                  </CardBody>
                </Card>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12">
              <Icon icon="lucide:clipboard-plus" className="text-6xl text-default-300 mb-4" />
              <h3 className="text-xl font-semibold mb-2">No Trials Created Yet</h3>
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
        </CardBody>
      </Card>
      
      <Card className="border border-divider">
        <CardHeader className="flex justify-between items-center">
          <div>
            <h3 className="text-lg font-semibold">Recent Applicants</h3>
            <p className="text-default-500 text-sm">Latest players who applied to your trials</p>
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
          <div className="flex flex-col gap-3">
            {trialApplicants.map((applicant) => (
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
        </CardBody>
      </Card>
      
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
              placeholder="City, State"
              startContent={<Icon icon="lucide:map-pin" className="text-default-400" />}
            />
            
            <Input
              label="Date"
              placeholder="Select date"
              type="date"
              startContent={<Icon icon="lucide:calendar" className="text-default-400" />}
            />
            
            <Select
              label="Age Range"
              placeholder="Select age range"
              startContent={<Icon icon="lucide:users" className="text-default-400" />}
            >
              <SelectItem key="14-17" value="14-17">14-17 years</SelectItem>
              <SelectItem key="16-19" value="16-19">16-19 years</SelectItem>
              <SelectItem key="17-21" value="17-21">17-21 years</SelectItem>
              <SelectItem key="18+" value="18+">18+ years</SelectItem>
            </Select>
            
            <Select
              label="Positions"
              placeholder="Select positions"
              selectionMode="multiple"
              startContent={<Icon icon="lucide:layout" className="text-default-400" />}
              className="md:col-span-2"
            >
              <SelectItem key="all" value="All Positions">All Positions</SelectItem>
              <SelectItem key="goalkeeper" value="Goalkeeper">Goalkeeper</SelectItem>
              <SelectItem key="defender" value="Defender">Defender</SelectItem>
              <SelectItem key="midfielder" value="Midfielder">Midfielder</SelectItem>
              <SelectItem key="forward" value="Forward">Forward</SelectItem>
            </Select>
            
            <div className="md:col-span-2">
              <Input
                label="Description"
                placeholder="Enter trial description"
                startContent={<Icon icon="lucide:file-text" className="text-default-400" />}
              />
            </div>
          </div>
          
          <Button
            color="primary"
            className="w-full mt-6"
            startContent={<Icon icon="lucide:plus" />}
            onPress={handleCreateTrial}
          >
            Create Trial
          </Button>
        </CardBody>
      </Card>
    </div>
  );
};

export default ScoutTrials;