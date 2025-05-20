import React from "react";
import { Card, CardBody, CardHeader, CardFooter, Button, Badge, Avatar, Chip } from "@heroui/react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";

interface Applicant {
  id: string;
  name: string;
  avatar: string;
  position: string;
  age: number;
  status: "pending" | "shortlisted" | "accepted" | "rejected";
  rating: number;
  verified: boolean;
}

interface TrialManagementCardProps {
  trialId: string;
  title: string;
  date: string;
  location: string;
  applicantsCount: number;
  applicants: Applicant[];
  onViewAll: (trialId: string) => void;
  onManageApplicant: (trialId: string, applicantId: string, action: string) => void;
}

const TrialManagementCard: React.FC<TrialManagementCardProps> = ({
  trialId,
  title,
  date,
  location,
  applicantsCount,
  applicants,
  onViewAll,
  onManageApplicant
}) => {
  return (
    <Card className="border border-divider">
      <CardHeader className="flex justify-between items-start">
        <div>
          <h3 className="text-lg font-semibold">{title}</h3>
          <div className="flex items-center gap-4 text-default-500 text-sm mt-1">
            <div className="flex items-center gap-1">
              <Icon icon="lucide:calendar" className="text-default-400" />
              <span>{date}</span>
            </div>
            <div className="flex items-center gap-1">
              <Icon icon="lucide:map-pin" className="text-default-400" />
              <span>{location}</span>
            </div>
          </div>
        </div>
        <Badge color="primary" content={applicantsCount}>
          <Icon icon="lucide:users" className="text-xl" />
        </Badge>
      </CardHeader>
      
      <CardBody className="border-t border-b border-divider py-4">
        <div className="flex flex-col gap-4">
          <h4 className="text-sm font-medium">Recent Applicants</h4>
          
          {applicants.length > 0 ? (
            <div className="flex flex-col gap-3">
              {applicants.slice(0, 3).map((applicant) => (
                <motion.div
                  key={applicant.id}
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  className="flex items-center justify-between p-2 rounded-md hover:bg-default-50"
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
                            onPress={() => onManageApplicant(trialId, applicant.id, "accept")}
                          >
                            <Icon icon="lucide:check" />
                          </Button>
                          <Button
                            isIconOnly
                            size="sm"
                            variant="light"
                            color="primary"
                            onPress={() => onManageApplicant(trialId, applicant.id, "shortlist")}
                          >
                            <Icon icon="lucide:bookmark" />
                          </Button>
                          <Button
                            isIconOnly
                            size="sm"
                            variant="light"
                            color="danger"
                            onPress={() => onManageApplicant(trialId, applicant.id, "reject")}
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
          ) : (
            <div className="flex flex-col items-center justify-center py-8">
              <Icon icon="lucide:user-x" className="text-4xl text-default-300" />
              <p className="mt-2 text-default-500">No applicants yet</p>
            </div>
          )}
        </div>
      </CardBody>
      
      <CardFooter>
        <Button 
          color="primary" 
          variant="flat"
          className="w-full"
          onPress={() => onViewAll(trialId)}
          endContent={<Icon icon="lucide:chevron-right" />}
        >
          View All Applicants
        </Button>
      </CardFooter>
    </Card>
  );
};

export default TrialManagementCard;