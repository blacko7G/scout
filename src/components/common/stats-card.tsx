import React from "react";
import { Card, CardBody, CardHeader, Progress } from "@heroui/react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";

interface StatCardProps {
  title: string;
  value: number | string;
  icon: string;
  color?: "primary" | "secondary" | "success" | "warning" | "danger";
  progress?: number;
  change?: {
    value: number;
    isPositive: boolean;
  };
}

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  icon,
  color = "primary",
  progress,
  change
}) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      <Card className="border border-divider">
        <CardHeader className="flex gap-3 pb-0">
          <div className={`p-2 rounded-md bg-${color}-100 text-${color}-500`}>
            <Icon icon={icon} width={20} height={20} />
          </div>
          <div className="flex flex-col">
            <p className="text-sm text-default-500">{title}</p>
            <div className="flex items-center gap-2">
              <h3 className="text-xl font-semibold">{value}</h3>
              {change && (
                <span className={`text-xs ${change.isPositive ? "text-success-500" : "text-danger-500"} flex items-center`}>
                  <Icon 
                    icon={change.isPositive ? "lucide:trending-up" : "lucide:trending-down"} 
                    className="mr-1" 
                    width={12} 
                    height={12} 
                  />
                  {change.isPositive ? "+" : ""}{change.value}%
                </span>
              )}
            </div>
          </div>
        </CardHeader>
        <CardBody>
          {progress !== undefined && (
            <Progress 
              value={progress} 
              color={color}
              size="sm"
              className="mt-2"
            />
          )}
        </CardBody>
      </Card>
    </motion.div>
  );
};

export default StatCard;