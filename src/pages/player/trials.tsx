import React from "react";
import { motion } from "framer-motion";
import { Card, CardBody, CardHeader, Button, Input, Select, SelectItem, Chip } from "@heroui/react";
import { Icon } from "@iconify/react";
import { useUser } from "../../context/user-context";

// Components
import TrialCard from "../../components/common/trial-card";

const PlayerTrials: React.FC = () => {
  const { user, addXp } = useUser();
  const [searchTerm, setSearchTerm] = React.useState("");
  const [locationFilter, setLocationFilter] = React.useState<Set<string>>(new Set([]));
  const [positionFilter, setPositionFilter] = React.useState<Set<string>>(new Set([]));
  const [ageFilter, setAgeFilter] = React.useState<Set<string>>(new Set([]));
  const [verifiedOnly, setVerifiedOnly] = React.useState(false);
  
  // Mock data
  const upcomingTrials = [
    {
      id: "t1",
      title: "Lagos FC Open Trials",
      academy: "Lagos Football Club",
      location: "Lagos, Nigeria",
      date: "June 15, 2024",
      positions: ["Midfielder", "Forward"],
      ageRange: "16-19",
      isVerified: true,
      isFeatured: true
    },
    {
      id: "t2",
      title: "Abuja United Academy Tryouts",
      academy: "Abuja United Academy",
      location: "Abuja, Nigeria",
      date: "June 22, 2024",
      positions: ["Goalkeeper", "Defender"],
      ageRange: "14-17",
      isVerified: true,
      isFeatured: false
    },
    {
      id: "t3",
      title: "Kano Stars Youth Selection",
      academy: "Kano Stars FC",
      location: "Kano, Nigeria",
      date: "July 5, 2024",
      positions: ["All Positions"],
      ageRange: "15-18",
      isVerified: true,
      isFeatured: false
    },
    {
      id: "t4",
      title: "Enugu Rangers Talent Hunt",
      academy: "Enugu Rangers",
      location: "Enugu, Nigeria",
      date: "July 12, 2024",
      positions: ["Midfielder", "Forward", "Defender"],
      ageRange: "16-20",
      isVerified: false,
      isFeatured: false
    },
    {
      id: "t5",
      title: "Port Harcourt City FC Trials",
      academy: "Port Harcourt City FC",
      location: "Port Harcourt, Nigeria",
      date: "July 18, 2024",
      positions: ["Goalkeeper", "Defender", "Midfielder"],
      ageRange: "17-21",
      isVerified: true,
      isFeatured: true
    },
    {
      id: "t6",
      title: "Calabar United Scouting Day",
      academy: "Calabar United",
      location: "Calabar, Nigeria",
      date: "July 25, 2024",
      positions: ["All Positions"],
      ageRange: "15-19",
      isVerified: false,
      isFeatured: false
    }
  ];
  
  const appliedTrials = [
    {
      id: "at1",
      title: "Ibadan FC Youth Trials",
      academy: "Ibadan FC",
      location: "Ibadan, Nigeria",
      date: "May 20, 2024",
      positions: ["Midfielder"],
      ageRange: "16-19",
      isVerified: true,
      isFeatured: false,
      status: "Pending"
    },
    {
      id: "at2",
      title: "Benin City Academy Selections",
      academy: "Benin City Academy",
      location: "Benin City, Nigeria",
      date: "May 15, 2024",
      positions: ["Midfielder", "Forward"],
      ageRange: "16-19",
      isVerified: true,
      isFeatured: false,
      status: "Shortlisted"
    }
  ];
  
  // Filter trials based on search and filters
  const filteredTrials = upcomingTrials.filter(trial => {
    // Search term filter
    if (searchTerm && !trial.title.toLowerCase().includes(searchTerm.toLowerCase()) && 
        !trial.academy.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !trial.location.toLowerCase().includes(searchTerm.toLowerCase())) {
      return false;
    }
    
    // Location filter
    if (locationFilter.size > 0) {
      const locations = Array.from(locationFilter);
      if (!locations.some(loc => trial.location.includes(loc))) {
        return false;
      }
    }
    
    // Position filter
    if (positionFilter.size > 0) {
      const positions = Array.from(positionFilter);
      if (!positions.some(pos => trial.positions.includes(pos) || trial.positions.includes("All Positions"))) {
        return false;
      }
    }
    
    // Age filter
    if (ageFilter.size > 0) {
      // This is a simplified check - in a real app you'd parse the age range and check properly
      const ages = Array.from(ageFilter);
      if (!ages.some(age => trial.ageRange.includes(age))) {
        return false;
      }
    }
    
    // Verified only filter
    if (verifiedOnly && !trial.isVerified) {
      return false;
    }
    
    return true;
  });
  
  // Event handlers
  const handleTrialApply = (id: string) => {
    console.log("Applied to trial:", id);
    // Add XP for applying to a trial
    addXp(20);
  };
  
  const handleTrialSave = (id: string) => {
    console.log("Saved trial:", id);
  };
  
  const handleTrialShare = (id: string) => {
    console.log("Shared trial:", id);
  };
  
  const handleResetFilters = () => {
    setSearchTerm("");
    setLocationFilter(new Set([]));
    setPositionFilter(new Set([]));
    setAgeFilter(new Set([]));
    setVerifiedOnly(false);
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
            <h1 className="text-2xl font-bold">Football Trials</h1>
            <p className="text-default-500">Find and apply for trials across Nigeria</p>
          </div>
        </div>
      </motion.div>
      
      <Card className="border border-divider">
        <CardBody>
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-lg">Find Trials</h3>
              <div className="flex items-center gap-1 text-primary">
                <Icon icon="lucide:search" />
                <span className="text-sm">Search Opportunities</span>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Search"
                placeholder="Search by title, academy or location"
                value={searchTerm}
                onValueChange={setSearchTerm}
                startContent={<Icon icon="lucide:search" className="text-default-400" />}
              />
              
              <Select
                label="Location"
                placeholder="Filter by location"
                selectionMode="multiple"
                selectedKeys={locationFilter}
                onSelectionChange={setLocationFilter as any}
                classNames={{
                  trigger: "min-h-unit-12",
                }}
                startContent={<Icon icon="lucide:map-pin" className="text-default-400" />}
              >
                <SelectItem key="Lagos" value="Lagos">Lagos</SelectItem>
                <SelectItem key="Abuja" value="Abuja">Abuja</SelectItem>
                <SelectItem key="Kano" value="Kano">Kano</SelectItem>
                <SelectItem key="Enugu" value="Enugu">Enugu</SelectItem>
                <SelectItem key="Port Harcourt" value="Port Harcourt">Port Harcourt</SelectItem>
                <SelectItem key="Calabar" value="Calabar">Calabar</SelectItem>
              </Select>
              
              <Select
                label="Position"
                placeholder="Filter by position"
                selectionMode="multiple"
                selectedKeys={positionFilter}
                onSelectionChange={setPositionFilter as any}
                classNames={{
                  trigger: "min-h-unit-12",
                }}
                startContent={<Icon icon="lucide:users" className="text-default-400" />}
              >
                <SelectItem key="Goalkeeper" value="Goalkeeper">Goalkeeper</SelectItem>
                <SelectItem key="Defender" value="Defender">Defender</SelectItem>
                <SelectItem key="Midfielder" value="Midfielder">Midfielder</SelectItem>
                <SelectItem key="Forward" value="Forward">Forward</SelectItem>
                <SelectItem key="All Positions" value="All Positions">All Positions</SelectItem>
              </Select>
              
              <Select
                label="Age Range"
                placeholder="Filter by age"
                selectionMode="multiple"
                selectedKeys={ageFilter}
                onSelectionChange={setAgeFilter as any}
                classNames={{
                  trigger: "min-h-unit-12",
                }}
                startContent={<Icon icon="lucide:calendar" className="text-default-400" />}
              >
                <SelectItem key="14" value="14">14-15 years</SelectItem>
                <SelectItem key="16" value="16">16-17 years</SelectItem>
                <SelectItem key="18" value="18">18-19 years</SelectItem>
                <SelectItem key="20" value="20">20+ years</SelectItem>
              </Select>
            </div>
            
            <div className="flex items-center justify-between">
              <Chip
                color={verifiedOnly ? "primary" : "default"}
                variant={verifiedOnly ? "solid" : "bordered"}
                startContent={<Icon icon="lucide:badge-check" />}
                onPress={() => setVerifiedOnly(!verifiedOnly)}
                className="cursor-pointer"
              >
                Verified Trials Only
              </Chip>
              
              <Button 
                variant="flat" 
                size="sm"
                onPress={handleResetFilters}
              >
                Reset Filters
              </Button>
            </div>
          </div>
        </CardBody>
      </Card>
      
      <div className="grid grid-cols-1 gap-6">
        <Card className="border border-divider">
          <CardHeader className="flex justify-between items-center">
            <h2 className="text-lg font-semibold">Applied Trials</h2>
            <Chip color="primary" variant="flat">{appliedTrials.length} Applications</Chip>
          </CardHeader>
          
          <CardBody>
            {appliedTrials.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {appliedTrials.map((trial) => (
                  <Card key={trial.id} className="border border-divider">
                    <CardBody>
                      <div className="flex flex-col gap-3">
                        <div className="flex justify-between items-start">
                          <div>
                            <div className="flex items-center gap-2">
                              <h3 className="font-semibold text-lg">{trial.title}</h3>
                              {trial.isVerified && (
                                <Icon icon="lucide:badge-check" className="text-primary" />
                              )}
                            </div>
                            <div className="flex items-center gap-1 text-default-500 text-sm">
                              <span>{trial.academy}</span>
                            </div>
                          </div>
                          <Chip 
                            color={
                              trial.status === "Shortlisted" ? "success" : 
                              trial.status === "Pending" ? "warning" : "default"
                            }
                          >
                            {trial.status}
                          </Chip>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-2">
                          <div className="flex items-center gap-2 text-sm">
                            <Icon icon="lucide:map-pin" className="text-default-500" />
                            <span>{trial.location}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <Icon icon="lucide:calendar" className="text-default-500" />
                            <span>{trial.date}</span>
                          </div>
                        </div>
                        
                        <div className="flex flex-wrap gap-2 mt-1">
                          {trial.positions.map((position, index) => (
                            <Chip key={index} size="sm" variant="flat" color="primary">
                              {position}
                            </Chip>
                          ))}
                        </div>
                      </div>
                    </CardBody>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-8">
                <Icon icon="lucide:clipboard" className="text-4xl text-default-300 mb-4" />
                <p className="text-default-500">You haven't applied to any trials yet</p>
              </div>
            )}
          </CardBody>
        </Card>
        
        <Card className="border border-divider">
          <CardHeader className="flex justify-between items-center">
            <h2 className="text-lg font-semibold">Upcoming Trials</h2>
            <Chip color="primary" variant="flat">{filteredTrials.length} Trials</Chip>
          </CardHeader>
          
          <CardBody>
            {filteredTrials.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredTrials.map((trial) => (
                  <TrialCard
                    key={trial.id}
                    id={trial.id}
                    title={trial.title}
                    academy={trial.academy}
                    location={trial.location}
                    date={trial.date}
                    positions={trial.positions}
                    ageRange={trial.ageRange}
                    isVerified={trial.isVerified}
                    isFeatured={trial.isFeatured}
                    onApply={handleTrialApply}
                    onSave={handleTrialSave}
                    onShare={handleTrialShare}
                  />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-8">
                <Icon icon="lucide:search-x" className="text-4xl text-default-300 mb-4" />
                <p className="text-default-500">No trials found matching your filters</p>
                <Button 
                  variant="flat" 
                  color="primary"
                  size="sm"
                  onPress={handleResetFilters}
                  className="mt-4"
                >
                  Reset Filters
                </Button>
              </div>
            )}
          </CardBody>
        </Card>
      </div>
    </div>
  );
};

export default PlayerTrials;