import React from "react";
import { motion } from "framer-motion";
import { Card, CardBody, CardFooter, Button, Chip, Badge } from "@heroui/react";
import { Icon } from "@iconify/react";

interface TrialCardProps {
  id: string;
  title: string;
  academy: string;
  location: string;
  date: string;
  positions: string[];
  ageRange: string;
  isVerified: boolean;
  isFeatured: boolean;
  onApply: (id: string) => void;
  onSave: (id: string) => void;
  onShare: (id: string) => void;
}

const TrialCard: React.FC<TrialCardProps> = ({
  id,
  title,
  academy,
  location,
  date,
  positions,
  ageRange,
  isVerified,
  isFeatured,
  onApply,
  onSave,
  onShare
}) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      <Card className="border border-divider overflow-visible">
        {isFeatured && (
          <div className="absolute -top-2 -right-2 z-10">
            <Badge content="Featured" color="warning" />
          </div>
        )}
        
        <CardBody>
          <div className="flex flex-col gap-3">
            <div className="flex justify-between items-start">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-lg">{title}</h3>
                  {isVerified && (
                    <Icon icon="lucide:badge-check" className="text-primary" />
                  )}
                </div>
                <div className="flex items-center gap-1 text-default-500 text-sm">
                  <span>{academy}</span>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-2">
              <div className="flex items-center gap-2 text-sm">
                <Icon icon="lucide:map-pin" className="text-default-500" />
                <span>{location}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Icon icon="lucide:calendar" className="text-default-500" />
                <span>{date}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Icon icon="lucide:users" className="text-default-500" />
                <span>{ageRange}</span>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-2 mt-1">
              {positions.map((position, index) => (
                <Chip key={index} size="sm" variant="flat" color="primary">
                  {position}
                </Chip>
              ))}
            </div>
          </div>
        </CardBody>
        
        <CardFooter className="border-t border-divider pt-3">
          <div className="flex justify-between w-full">
            <Button 
              color="primary" 
              className="flex-1"
              onPress={() => onApply(id)}
            >
              Apply Now
            </Button>
            <div className="flex gap-2 ml-2">
              <Button
                isIconOnly
                variant="flat"
                onPress={() => onSave(id)}
              >
                <Icon icon="lucide:bookmark" />
              </Button>
              <Button
                isIconOnly
                variant="flat"
                onPress={() => onShare(id)}
              >
                <Icon icon="lucide:share" />
              </Button>
            </div>
          </div>
        </CardFooter>
      </Card>
    </motion.div>
  );
};

export default TrialCard;