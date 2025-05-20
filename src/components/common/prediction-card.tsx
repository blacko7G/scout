import React from "react";
import { motion } from "framer-motion";
import { Card, CardBody, CardFooter, Button, Progress } from "@heroui/react";
import { Icon } from "@iconify/react";

interface PredictionCardProps {
  id: string;
  homeTeam: {
    name: string;
    logo: string;
    odds: number;
    votes: number;
  };
  awayTeam: {
    name: string;
    logo: string;
    odds: number;
    votes: number;
  };
  matchTime: string;
  totalVotes: number;
  isLive?: boolean;
  onPredictHome: (id: string) => void;
  onPredictDraw: (id: string) => void;
  onPredictAway: (id: string) => void;
}

const PredictionCard: React.FC<PredictionCardProps> = ({
  id,
  homeTeam,
  awayTeam,
  matchTime,
  totalVotes,
  isLive = false,
  onPredictHome,
  onPredictDraw,
  onPredictAway
}) => {
  // Calculate vote percentages
  const homeVotePercentage = Math.round((homeTeam.votes / totalVotes) * 100) || 0;
  const awayVotePercentage = Math.round((awayTeam.votes / totalVotes) * 100) || 0;
  const drawVotePercentage = 100 - homeVotePercentage - awayVotePercentage;
  
  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      <Card className="border border-divider overflow-visible">
        <CardBody>
          <div className="flex flex-col gap-4">
            {isLive && (
              <div className="flex items-center gap-2 text-danger">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-danger opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-danger"></span>
                </span>
                <span className="text-sm font-medium">LIVE NOW</span>
              </div>
            )}
            
            <div className="flex justify-between items-center">
              <div className="flex flex-col items-center gap-2 w-1/3">
                <img src={homeTeam.logo} alt={homeTeam.name} className="w-12 h-12 object-contain" />
                <h3 className="font-semibold text-center">{homeTeam.name}</h3>
                <div className="bg-primary/10 text-primary px-2 py-1 rounded text-xs">
                  {homeTeam.odds}x
                </div>
              </div>
              
              <div className="flex flex-col items-center w-1/3">
                <div className="text-xl font-anton">VS</div>
                <div className="text-xs text-default-500 mt-2">{matchTime}</div>
                <div className="text-xs mt-1">{totalVotes.toLocaleString()} votes</div>
              </div>
              
              <div className="flex flex-col items-center gap-2 w-1/3">
                <img src={awayTeam.logo} alt={awayTeam.name} className="w-12 h-12 object-contain" />
                <h3 className="font-semibold text-center">{awayTeam.name}</h3>
                <div className="bg-primary/10 text-primary px-2 py-1 rounded text-xs">
                  {awayTeam.odds}x
                </div>
              </div>
            </div>
            
            <div className="flex flex-col gap-2">
              <div className="flex justify-between text-xs">
                <span>{homeVotePercentage}%</span>
                <span>Draw {drawVotePercentage}%</span>
                <span>{awayVotePercentage}%</span>
              </div>
              <div className="flex h-2 w-full rounded-full overflow-hidden">
                <div 
                  className="bg-primary" 
                  style={{ width: `${homeVotePercentage}%` }}
                ></div>
                <div 
                  className="bg-default-300" 
                  style={{ width: `${drawVotePercentage}%` }}
                ></div>
                <div 
                  className="bg-secondary" 
                  style={{ width: `${awayVotePercentage}%` }}
                ></div>
              </div>
            </div>
          </div>
        </CardBody>
        
        <CardFooter className="border-t border-divider pt-3">
          <div className="flex justify-between w-full gap-2">
            <Button 
              color="primary" 
              variant="flat"
              className="flex-1"
              onPress={() => onPredictHome(id)}
            >
              Home
            </Button>
            <Button 
              variant="flat"
              className="flex-1"
              onPress={() => onPredictDraw(id)}
            >
              Draw
            </Button>
            <Button 
              color="secondary" 
              variant="flat"
              className="flex-1"
              onPress={() => onPredictAway(id)}
            >
              Away
            </Button>
          </div>
        </CardFooter>
      </Card>
    </motion.div>
  );
};

export default PredictionCard;