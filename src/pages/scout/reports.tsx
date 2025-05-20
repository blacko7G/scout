import React from "react";
import { motion } from "framer-motion";
import { Card, CardBody, CardHeader, Button, Input, Select, SelectItem, Chip, Badge, Textarea } from "@heroui/react";
import { Icon } from "@iconify/react";
import { useUser } from "../../context/user-context";

const ScoutReports: React.FC = () => {
  const { user, addXp } = useUser();
  const [activeTab, setActiveTab] = React.useState("all");
  
  // Mock data
  const reports = [
    {
      id: "r1",
      playerName: "David Okonkwo",
      playerAvatar: "https://img.heroui.chat/image/avatar?w=200&h=200&u=101",
      playerPosition: "Striker",
      playerTeam: "Lagos City FC",
      date: "May 15, 2024",
      rating: 8.2,
      strengths: ["Finishing", "Pace", "Positioning"],
      weaknesses: ["Aerial ability", "Defensive contribution"],
      notes: "Excellent finisher with good movement in the box. Has potential to play at a higher level with proper development.",
      status: "Complete"
    },
    {
      id: "r2",
      playerName: "Emmanuel Adebayo",
      playerAvatar: "https://img.heroui.chat/image/avatar?w=200&h=200&u=102",
      playerPosition: "Midfielder",
      playerTeam: "Abuja United",
      date: "May 10, 2024",
      rating: 7.8,
      strengths: ["Passing", "Vision", "Technical ability"],
      weaknesses: ["Defensive positioning", "Physical strength"],
      notes: "Creative midfielder with excellent passing range. Needs to improve defensive awareness to become more complete.",
      status: "Complete"
    },
    {
      id: "r3",
      playerName: "Chukwu Eze",
      playerAvatar: "https://img.heroui.chat/image/avatar?w=200&h=200&u=104",
      playerPosition: "Goalkeeper",
      playerTeam: "Enugu Rangers",
      date: "May 20, 2024",
      rating: 8.0,
      strengths: ["Shot-stopping", "Distribution", "Reflexes"],
      weaknesses: ["Command of area", "Communication"],
      notes: "Excellent shot-stopper with good distribution. Needs to be more commanding in his area.",
      status: "Draft"
    }
  ];
  
  // Event handlers
  const handleCreateReport = () => {
    console.log("Create report");
    addXp(20);
  };
  
  const handleEditReport = (reportId: string) => {
    console.log("Edit report:", reportId);
  };
  
  const handleDeleteReport = (reportId: string) => {
    console.log("Delete report:", reportId);
  };
  
  const handleShareReport = (reportId: string) => {
    console.log("Share report:", reportId);
    addXp(10);
  };
  
  const handleDownloadReport = (reportId: string) => {
    console.log("Download report:", reportId);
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
            <h1 className="text-2xl font-bold">Scouting Reports</h1>
            <p className="text-default-500">Create and manage detailed player evaluations</p>
          </div>
          <Button
            color="primary"
            startContent={<Icon icon="lucide:plus" />}
            onPress={handleCreateReport}
          >
            Create New Report
          </Button>
        </div>
      </motion.div>
      
      <Card className="border border-divider">
        <CardHeader className="flex justify-between items-center">
          <div>
            <h3 className="text-lg font-semibold">My Reports</h3>
            <p className="text-default-500 text-sm">{reports.length} reports created</p>
          </div>
          <div className="flex gap-2">
            <Select
              label="Filter"
              placeholder="All Reports"
              selectedKeys={new Set([activeTab])}
              onSelectionChange={setActiveTab as any}
              className="w-40"
              size="sm"
            >
              <SelectItem key="all" value="all">All Reports</SelectItem>
              <SelectItem key="complete" value="complete">Complete</SelectItem>
              <SelectItem key="draft" value="draft">Drafts</SelectItem>
            </Select>
          </div>
        </CardHeader>
        <CardBody>
          {reports.length > 0 ? (
            <div className="flex flex-col gap-4">
              {reports.map((report) => (
                <Card key={report.id} className="border border-divider">
                  <CardBody>
                    <div className="flex flex-col gap-4">
                      <div className="flex justify-between items-start">
                        <div className="flex gap-3">
                          <Avatar src={report.playerAvatar} className="w-14 h-14" />
                          <div>
                            <h3 className="font-semibold text-lg">{report.playerName}</h3>
                            <div className="flex items-center gap-1 text-default-500 text-sm">
                              <span>{report.playerPosition}</span>
                              <span>•</span>
                              <span>{report.playerTeam}</span>
                            </div>
                            <div className="text-xs text-default-400 mt-1">
                              Report created on {report.date}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="flex flex-col items-center">
                            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                              <span className="font-bold text-white">{report.rating}</span>
                            </div>
                            <span className="text-xs text-default-500 mt-1">Rating</span>
                          </div>
                          <Chip 
                            color={report.status === "Complete" ? "success" : "warning"} 
                            size="sm"
                          >
                            {report.status}
                          </Chip>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <h4 className="text-sm font-medium mb-2">Strengths</h4>
                          <div className="flex flex-wrap gap-2">
                            {report.strengths.map((strength, index) => (
                              <Chip key={index} size="sm" variant="flat" color="success">
                                {strength}
                              </Chip>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h4 className="text-sm font-medium mb-2">Areas for Improvement</h4>
                          <div className="flex flex-wrap gap-2">
                            {report.weaknesses.map((weakness, index) => (
                              <Chip key={index} size="sm" variant="flat" color="danger">
                                {weakness}
                              </Chip>
                            ))}
                          </div>
                        </div>
                      </div>
                      
                      <div>
                        <h4 className="text-sm font-medium mb-2">Scout Notes</h4>
                        <p className="text-sm bg-default-50 p-3 rounded-lg">{report.notes}</p>
                      </div>
                      
                      <div className="flex justify-between gap-2">
                        <Button 
                          color="primary" 
                          variant="flat"
                          className="flex-1"
                          startContent={<Icon icon="lucide:edit" />}
                          onPress={() => handleEditReport(report.id)}
                        >
                          Edit Report
                        </Button>
                        <Button
                          variant="flat"
                          startContent={<Icon icon="lucide:share" />}
                          onPress={() => handleShareReport(report.id)}
                        >
                          Share
                        </Button>
                        <Button
                          variant="flat"
                          startContent={<Icon icon="lucide:download" />}
                          onPress={() => handleDownloadReport(report.id)}
                        >
                          Export
                        </Button>
                        <Button
                          isIconOnly
                          variant="flat"
                          color="danger"
                          onPress={() => handleDeleteReport(report.id)}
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
              <Icon icon="lucide:file-text" className="text-6xl text-default-300 mb-4" />
              <h3 className="text-xl font-semibold mb-2">No Reports Created Yet</h3>
              <p className="text-default-500 mb-6 text-center max-w-md">
                Create your first scouting report to track player evaluations and development.
              </p>
              <Button 
                color="primary"
                startContent={<Icon icon="lucide:plus" />}
                onPress={handleCreateReport}
              >
                Create Report
              </Button>
            </div>
          )}
        </CardBody>
      </Card>
      
      <Card className="border border-divider">
        <CardHeader>
          <h3 className="text-lg font-semibold">Create New Report</h3>
        </CardHeader>
        <CardBody>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              label="Player"
              placeholder="Select player"
              startContent={<Icon icon="lucide:user" className="text-default-400" />}
            >
              <SelectItem key="p1" value="David Okonkwo">David Okonkwo</SelectItem>
              <SelectItem key="p2" value="Emmanuel Adebayo">Emmanuel Adebayo</SelectItem>
              <SelectItem key="p3" value="Ibrahim Hassan">Ibrahim Hassan</SelectItem>
              <SelectItem key="p4" value="Chukwu Eze">Chukwu Eze</SelectItem>
            </Select>
            
            <Input
              label="Match/Event"
              placeholder="e.g., Lagos FC vs Abuja United"
              startContent={<Icon icon="lucide:flag" className="text-default-400" />}
            />
            
            <Input
              label="Date"
              placeholder="Select date"
              type="date"
              startContent={<Icon icon="lucide:calendar" className="text-default-400" />}
            />
            
            <Input
              type="number"
              label="Overall Rating (1-10)"
              placeholder="e.g., 7.5"
              min={1}
              max={10}
              step={0.1}
              startContent={<Icon icon="lucide:star" className="text-default-400" />}
            />
            
            <div className="md:col-span-2">
              <Input
                label="Strengths"
                placeholder="e.g., Finishing, Pace, Positioning (comma separated)"
                startContent={<Icon icon="lucide:plus-circle" className="text-default-400" />}
              />
            </div>
            
            <div className="md:col-span-2">
              <Input
                label="Areas for Improvement"
                placeholder="e.g., Aerial ability, Defensive contribution (comma separated)"
                startContent={<Icon icon="lucide:minus-circle" className="text-default-400" />}
              />
            </div>
            
            <div className="md:col-span-2">
              <Textarea
                label="Detailed Notes"
                placeholder="Enter your detailed evaluation of the player..."
                minRows={4}
              />
            </div>
            
            <Select
              label="Report Status"
              placeholder="Select status"
              startContent={<Icon icon="lucide:check-circle" className="text-default-400" />}
            >
              <SelectItem key="draft" value="Draft">Draft</SelectItem>
              <SelectItem key="complete" value="Complete">Complete</SelectItem>
            </Select>
            
            <Select
              label="Visibility"
              placeholder="Select visibility"
              startContent={<Icon icon="lucide:eye" className="text-default-400" />}
            >
              <SelectItem key="private" value="Private">Private</SelectItem>
              <SelectItem key="team" value="Team">Team Only</SelectItem>
              <SelectItem key="public" value="Public">Public</SelectItem>
            </Select>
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
              onPress={handleCreateReport}
            >
              Complete Report
            </Button>
          </div>
        </CardBody>
      </Card>
      
      <Card className="border border-divider">
        <CardHeader>
          <h3 className="text-lg font-semibold">Report Templates</h3>
        </CardHeader>
        <CardBody>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="border border-divider">
              <CardBody className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-semibold">Basic Evaluation</h4>
                  <Icon icon="lucide:file-text" className="text-primary" />
                </div>
                <p className="text-sm text-default-500 mb-3">
                  Simple player evaluation with strengths, weaknesses, and overall rating.
                </p>
                <Button 
                  variant="flat" 
                  color="primary"
                  size="sm"
                  className="w-full"
                >
                  Use Template
                </Button>
              </CardBody>
            </Card>
            
            <Card className="border border-divider">
              <CardBody className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-semibold">Detailed Analysis</h4>
                  <Icon icon="lucide:file-text" className="text-primary" />
                </div>
                <p className="text-sm text-default-500 mb-3">
                  Comprehensive evaluation with technical, tactical, physical, and mental attributes.
                </p>
                <Button 
                  variant="flat" 
                  color="primary"
                  size="sm"
                  className="w-full"
                >
                  Use Template
                </Button>
              </CardBody>
            </Card>
            
            <Card className="border border-divider">
              <CardBody className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-semibold">Match Performance</h4>
                  <Icon icon="lucide:file-text" className="text-primary" />
                </div>
                <p className="text-sm text-default-500 mb-3">
                  Focused on single-match performance with key moments and statistics.
                </p>
                <Button 
                  variant="flat" 
                  color="primary"
                  size="sm"
                  className="w-full"
                >
                  Use Template
                </Button>
              </CardBody>
            </Card>
          </div>
        </CardBody>
      </Card>
    </div>
  );
};

export default ScoutReports;