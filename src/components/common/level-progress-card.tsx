import React from "react";
import { motion } from "framer-motion";
import { Card, CardBody, CardFooter, Button, Progress } from "@heroui/react";
import { Icon } from "@iconify/react";

interface LevelProgressCardProps {
  level: number;
  xp: number;
  xpToNextLevel: number;
  rewards: {
    icon: string;
    name: string;
    unlocked: boolean;
  }[];
  onViewAllRewards: () => void;
}

const LevelProgressCard: React.FC<LevelProgressCardProps> = ({
  level,
  xp,
  xpToNextLevel,
  rewards,
  onViewAllRewards
}) => {
  const progressPercentage = Math.min((xp / xpToNextLevel) * 100, 100);
  const xpRemaining = xpToNextLevel - xp;
  
  return (
    <Card className="border border-divider">
      <CardBody>
        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="font-semibold text-lg">Level {level}</h3>
              <p className="text-default-500 text-sm">{xpRemaining} XP to Level {level + 1}</p>
            </div>
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
              className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center"
            >
              <span className="font-bold text-white">{level}</span>
            </motion.div>
          </div>
          
          <div className="flex flex-col gap-1">
            <div className="flex justify-between text-sm">
              <span>Progress</span>
              <span>{xp}/{xpToNextLevel} XP</span>
            </div>
            <Progress 
              value={progressPercentage} 
              color="primary"
              size="sm"
              className="mt-1"
            />
          </div>
          
          <div>
            <h4 className="text-sm font-medium mb-2">Level Rewards</h4>
            <div className="flex gap-3">
              {rewards.map((reward, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -5 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  className={`flex flex-col items-center p-2 rounded-md ${reward.unlocked ? 'bg-primary/10' : 'bg-default-100'}`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${reward.unlocked ? 'bg-primary text-white' : 'bg-default-200 text-default-500'}`}>
                    <Icon icon={reward.icon} />
                  </div>
                  <span className="text-xs mt-1">{reward.name}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </CardBody>
      
      <CardFooter className="border-t border-divider pt-3">
        <Button 
          variant="flat" 
          color="primary"
          startContent={<Icon icon="lucide:award" />}
          onPress={onViewAllRewards}
          className="w-full"
        >
          View All Rewards
        </Button>
      </CardFooter>
    </Card>
  );
};

export default LevelProgressCard;