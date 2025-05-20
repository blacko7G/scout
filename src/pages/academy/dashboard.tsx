import React from "react";
import { motion } from "framer-motion";
import { Card, CardBody, CardHeader, Button, Tabs, Tab } from "@heroui/react";
import { Icon } from "@iconify/react";
import { useUser } from "../../context/user-context";

// Components
import StatCard from "../../components/common/stats-card";
import TrialManagementCard from "../../components/academy/trial-management-card";

const AcademyDashboard: React.FC = () => {
  const { user, addXp } = useUser();
  const [activeTab, setActiveTab] = React.useState("overview");
  
  // Mock data
  const trials = [
    {
      trialId: "t1",
      title: "U17 Talent Search",
      date: "June 15, 2024",
      location: "Lagos Stadium",
      applicantsCount: 24,
      applicants: [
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
        }
      ]
    },
    {
      trialId: "t2",
      title: "Goalkeeper Tryouts",
      date: "June 22, 2024",
      location: "Academy Training Ground",
      applicantsCount: 12,
      applicants: [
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
      ]
    }
  ];
  
  // Event handlers
  const handleViewAllApplicants = (trialId: string) => {
    console.log("View all applicants for trial:", trialId);
  };
  
  const handleManageApplicant = (trialId: string, applicantId: string, action: string) => {
    console.log("Manage applicant:", { trialId, applicantId, action });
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
            <h1 className="text-2xl font-bold">Academy Dashboard</h1>
            <p className="text-default-500">Manage your academy and trials</p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="flat"
              color="primary"
              startContent={<Icon icon="lucide:users" />}
            >
              Team Roster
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
          title="Active Trials"
          value="2"
          icon="lucide:clipboard-check"
          color="primary"
        />
        <StatCard
          title="Total Applicants"
          value="36"
          icon="lucide:users"
          color="secondary"
        />
        <StatCard
          title="Accepted Players"
          value="8"
          icon="lucide:user-check"
          color="success"
        />
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Tabs 
            aria-label="Academy Dashboard Tabs" 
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
              <div className="mt-6 grid grid-cols-1 gap-6">
                <Card className="border border-divider">
                  <CardHeader className="flex justify-between items-center">
                    <div>
                      <h3 className="text-lg font-semibold">Academy Profile</h3>
                      <p className="text-default-500 text-sm">Your academy information</p>
                    </div>
                    <Button
                      variant="flat"
                      color="primary"
                      startContent={<Icon icon="lucide:edit" />}
                    >
                      Edit
                    </Button>
                  </CardHeader>
                  <CardBody>
                    <div className="flex flex-col md:flex-row gap-6">
                      <div className="md:w-1/3">
                        <img 
                          src="https://img.heroui.chat/image/sports?w=400&h=400&u=10" 
                          alt="Academy Logo" 
                          className="w-full aspect-square object-cover rounded-lg"
                        />
                      </div>
                      <div className="md:w-2/3 flex flex-col gap-4">
                        <div>
                          <h3 className="text-xl font-semibold">Lagos Football Academy</h3>
                          <p className="text-default-500">Premier youth development center in Lagos, Nigeria</p>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="flex flex-col gap-1">
                            <span className="text-sm text-default-500">Location</span>
                            <span className="font-medium">Lagos, Nigeria</span>
                          </div>
                          <div className="flex flex-col gap-1">
                            <span className="text-sm text-default-500">Founded</span>
                            <span className="font-medium">2015</span>
                          </div>
                          <div className="flex flex-col gap-1">
                            <span className="text-sm text-default-500">Age Groups</span>
                            <span className="font-medium">U13, U15, U17, U19</span>
                          </div>
                          <div className="flex flex-col gap-1">
                            <span className="text-sm text-default-500">Contact</span>
                            <span className="font-medium">info@lagosfa.com</span>
                          </div>
                        </div>
                        
                        <div>
                          <h4 className="font-medium mb-2">About</h4>
                          <p className="text-default-500 text-sm">
                            Lagos Football Academy is dedicated to developing young Nigerian talent through 
                            professional coaching, modern facilities, and a holistic approach to player development.
                            Our graduates have gone on to play professionally in Nigeria and abroad.
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardBody>
                </Card>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {trials.map((trial) => (
                    <TrialManagementCard
                      key={trial.trialId}
                      trialId={trial.trialId}
                      title={trial.title}
                      date={trial.date}
                      location={trial.location}
                      applicantsCount={trial.applicantsCount}
                      applicants={trial.applicants}
                      onViewAll={handleViewAllApplicants}
                      onManageApplicant={handleManageApplicant}
                    />
                  ))}
                </div>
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
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                {trials.map((trial) => (
                  <TrialManagementCard
                    key={trial.trialId}
                    trialId={trial.trialId}
                    title={trial.title}
                    date={trial.date}
                    location={trial.location}
                    applicantsCount={trial.applicantsCount}
                    applicants={trial.applicants}
                    onViewAll={handleViewAllApplicants}
                    onManageApplicant={handleManageApplicant}
                  />
                ))}
                
                <Card className="border border-divider border-dashed flex flex-col items-center justify-center p-6">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Icon icon="lucide:plus" className="text-primary text-2xl" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Create New Trial</h3>
                  <p className="text-default-500 text-sm text-center mb-4">
                    Set up a new trial to discover talented players for your academy
                  </p>
                  <Button 
                    color="primary"
                    startContent={<Icon icon="lucide:plus" />}
                  >
                    Create Trial
                  </Button>
                </Card>
              </div>
            </Tab>
            <Tab
              key="roster"
              title={
                <div className="flex items-center gap-2">
                  <Icon icon="lucide:users" />
                  <span>Team Roster</span>
                </div>
              }
            >
              <div className="mt-6 flex flex-col items-center justify-center py-12">
                <Icon icon="lucide:users" className="text-6xl text-default-300 mb-4" />
                <h3 className="text-xl font-semibold mb-2">Team Roster Coming Soon</h3>
                <p className="text-default-500 mb-6 text-center max-w-md">
                  Manage your academy teams, track player development, and organize training sessions.
                </p>
                <Button 
                  color="primary"
                  variant="flat"
                >
                  Get Notified
                </Button>
              </div>
            </Tab>
            <Tab
              key="coaches"
              title={
                <div className="flex items-center gap-2">
                  <Icon icon="lucide:award" />
                  <span>Coaches</span>
                </div>
              }
            >
              <div className="mt-6 flex flex-col items-center justify-center py-12">
                <Icon icon="lucide:award" className="text-6xl text-default-300 mb-4" />
                <h3 className="text-xl font-semibold mb-2">Coaches Management Coming Soon</h3>
                <p className="text-default-500 mb-6 text-center max-w-md">
                  Manage your coaching staff, assign teams, and track coaching performance.
                </p>
                <Button 
                  color="primary"
                  variant="flat"
                >
                  Get Notified
                </Button>
              </div>
            </Tab>
          </Tabs>
        </div>
        
        <div className="flex flex-col gap-6">
          <Card className="border border-divider">
            <CardBody>
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">Upcoming Events</h3>
                  <Icon icon="lucide:calendar" className="text-primary" />
                </div>
                
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-default-50">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                      <Icon icon="lucide:clipboard-check" className="text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium">U17 Talent Search</h4>
                      <p className="text-xs text-default-500">June 15, 2024 • Lagos Stadium</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-default-50">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                      <Icon icon="lucide:clipboard-check" className="text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium">Goalkeeper Tryouts</h4>
                      <p className="text-xs text-default-500">June 22, 2024 • Academy Ground</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-default-50">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                      <Icon icon="lucide:trophy" className="text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium">Lagos Youth Cup</h4>
                      <p className="text-xs text-default-500">July 5-10, 2024 • City Stadium</p>
                    </div>
                  </div>
                </div>
                
                <Button 
                  variant="flat" 
                  color="primary"
                  className="w-full"
                  startContent={<Icon icon="lucide:plus" />}
                >
                  Add Event
                </Button>
              </div>
            </CardBody>
          </Card>
          
          <Card className="border border-divider">
            <CardBody>
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">Academy Stats</h3>
                  <Icon icon="lucide:bar-chart-2" className="text-primary" />
                </div>
                
                <div className="flex flex-col gap-3">
                  <div className="flex justify-between items-center">
                    <span className="text-default-500">Total Players</span>
                    <span className="font-semibold">86</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-default-500">Age Groups</span>
                    <span className="font-semibold">4</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-default-500">Coaches</span>
                    <span className="font-semibold">12</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-default-500">Pro Graduates</span>
                    <span className="font-semibold">24</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-default-500">Trophies Won</span>
                    <span className="font-semibold">8</span>
                  </div>
                </div>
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
                    startContent={<Icon icon="lucide:users" />}
                    className="justify-start"
                  >
                    Manage Roster
                  </Button>
                  <Button
                    variant="flat"
                    startContent={<Icon icon="lucide:calendar" />}
                    className="justify-start"
                  >
                    Schedule Event
                  </Button>
                  <Button
                    variant="flat"
                    startContent={<Icon icon="lucide:message-circle" />}
                    className="justify-start"
                  >
                    Message Players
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

export default AcademyDashboard;