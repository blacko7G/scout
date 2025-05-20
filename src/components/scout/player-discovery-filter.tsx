import React from "react";
import { Card, CardBody, CardFooter, Input, Select, SelectItem, Button, Chip } from "@heroui/react";
import { Icon } from "@iconify/react";

interface PlayerDiscoveryFilterProps {
  onApplyFilters: (filters: any) => void;
  onResetFilters: () => void;
}

const positions = [
  { label: "Goalkeeper", value: "GK" },
  { label: "Center Back", value: "CB" },
  { label: "Right Back", value: "RB" },
  { label: "Left Back", value: "LB" },
  { label: "Defensive Midfielder", value: "DM" },
  { label: "Central Midfielder", value: "CM" },
  { label: "Attacking Midfielder", value: "AM" },
  { label: "Right Winger", value: "RW" },
  { label: "Left Winger", value: "LW" },
  { label: "Striker", value: "ST" },
];

const ageRanges = [
  { label: "Under 15", value: "U15" },
  { label: "Under 17", value: "U17" },
  { label: "Under 19", value: "U19" },
  { label: "Under 21", value: "U21" },
  { label: "Under 23", value: "U23" },
  { label: "Senior", value: "SR" },
];

const PlayerDiscoveryFilter: React.FC<PlayerDiscoveryFilterProps> = ({
  onApplyFilters,
  onResetFilters
}) => {
  const [location, setLocation] = React.useState("");
  const [position, setPosition] = React.useState<Set<string>>(new Set([]));
  const [ageRange, setAgeRange] = React.useState<Set<string>>(new Set([]));
  const [minRating, setMinRating] = React.useState("");
  const [verifiedOnly, setVerifiedOnly] = React.useState(false);
  
  const handleApplyFilters = () => {
    const filters = {
      location: location || undefined,
      positions: Array.from(position),
      ageRanges: Array.from(ageRange),
      minRating: minRating ? parseFloat(minRating) : undefined,
      verifiedOnly
    };
    
    onApplyFilters(filters);
  };
  
  const handleResetFilters = () => {
    setLocation("");
    setPosition(new Set([]));
    setAgeRange(new Set([]));
    setMinRating("");
    setVerifiedOnly(false);
    onResetFilters();
  };
  
  return (
    <Card className="border border-divider">
      <CardBody>
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-lg">Player Discovery</h3>
            <div className="flex items-center gap-1 text-primary">
              <Icon icon="lucide:binoculars" />
              <span className="text-sm">Find Talent</span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Location"
              placeholder="City, State or Country"
              value={location}
              onValueChange={setLocation}
              startContent={<Icon icon="lucide:map-pin" className="text-default-400" />}
            />
            
            <Input
              type="number"
              label="Minimum Rating"
              placeholder="e.g. 7.0"
              value={minRating}
              onValueChange={setMinRating}
              startContent={<Icon icon="lucide:star" className="text-default-400" />}
              min={0}
              max={10}
              step={0.1}
            />
            
            <Select
              label="Position"
              placeholder="Select positions"
              selectionMode="multiple"
              selectedKeys={position}
              onSelectionChange={setPosition as any}
              classNames={{
                trigger: "min-h-unit-12",
              }}
              startContent={<Icon icon="lucide:users" className="text-default-400" />}
            >
              {positions.map((pos) => (
                <SelectItem key={pos.value} value={pos.value}>
                  {pos.label}
                </SelectItem>
              ))}
            </Select>
            
            <Select
              label="Age Range"
              placeholder="Select age ranges"
              selectionMode="multiple"
              selectedKeys={ageRange}
              onSelectionChange={setAgeRange as any}
              classNames={{
                trigger: "min-h-unit-12",
              }}
              startContent={<Icon icon="lucide:calendar" className="text-default-400" />}
            >
              {ageRanges.map((age) => (
                <SelectItem key={age.value} value={age.value}>
                  {age.label}
                </SelectItem>
              ))}
            </Select>
          </div>
          
          <div className="flex items-center gap-2">
            <Chip
              color={verifiedOnly ? "primary" : "default"}
              variant={verifiedOnly ? "solid" : "bordered"}
              startContent={<Icon icon="lucide:badge-check" />}
              onPress={() => setVerifiedOnly(!verifiedOnly)}
              className="cursor-pointer"
            >
              Verified Players Only
            </Chip>
          </div>
        </div>
      </CardBody>
      
      <CardFooter className="border-t border-divider pt-3">
        <div className="flex gap-2 w-full">
          <Button 
            variant="flat" 
            onPress={handleResetFilters}
            className="flex-1"
          >
            Reset
          </Button>
          <Button 
            color="primary" 
            onPress={handleApplyFilters}
            className="flex-1"
            startContent={<Icon icon="lucide:filter" />}
          >
            Apply Filters
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
};

export default PlayerDiscoveryFilter;