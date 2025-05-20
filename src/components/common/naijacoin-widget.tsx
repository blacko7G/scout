import React from "react";
import { motion } from "framer-motion";
import { Card, CardBody, Button, Progress } from "@heroui/react";
import { Icon } from "@iconify/react";

interface NaijaCoinWidgetProps {
  coins: number;
  dailyGoal: number;
  dailyProgress: number;
  onEarnMore: () => void;
}

const NaijaCoinWidget: React.FC<NaijaCoinWidgetProps> = ({
  coins,
  dailyGoal,
  dailyProgress,
  onEarnMore
}) => {
  const progressPercentage = Math.min((dailyProgress / dailyGoal) * 100, 100);
  
  return (
    <Card className="border border-divider">
      <CardBody>
        <div className="flex flex-col gap-3">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <motion.div
                initial={{ rotateY: 0 }}
                animate={{ rotateY: 360 }}
                transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 5 }}
                className="w-10 h-10 rounded-full bg-warning flex items-center justify-center"
              >
                <span className="font-bold text-black text-lg">₦</span>
              </motion.div>
              <div>
                <h3 className="font-semibold">NaijaCoins</h3>
                <p className="text-default-500 text-sm">Your virtual currency</p>
              </div>
            </div>
            <div className="text-2xl font-bold">{coins}</div>
          </div>
          
          <div className="flex flex-col gap-1">
            <div className="flex justify-between text-sm">
              <span>Daily Goal</span>
              <span>{dailyProgress}/{dailyGoal}</span>
            </div>
            <Progress 
              value={progressPercentage} 
              color="warning"
              size="sm"
              className="mt-1"
            />
          </div>
          
          <Button
            color="warning"
            variant="flat"
            startContent={<Icon icon="lucide:plus-circle" />}
            onPress={onEarnMore}
            className="w-full"
          >
            Earn More Coins
          </Button>
        </div>
      </CardBody>
    </Card>
  );
};

export default NaijaCoinWidget;