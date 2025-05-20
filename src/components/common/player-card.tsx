import React from "react";
import { motion } from "framer-motion";
import { Card, CardBody, Avatar, Badge, Button } from "@heroui/react";
import { Icon } from "@iconify/react";

interface PlayerCardProps {
  id: string;
  name: string;
  position: string;
  team: string;
  rating: number;
  avatar: string;
  verified: boolean;
  stats: {
    goals?: number;
    assists?: number;
    matches?: number;
  };
  onViewProfile?: (id: string) => void;
  onAddToWatchlist?: (id: string) => void;
}

const PlayerCard: React.FC<PlayerCardProps> = ({
  id,
  name,
  position,
  team,
  rating,
  avatar,
  verified,
  stats,
  onViewProfile,
  onAddToWatchlist
}) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      <Card 
        className="player-card border border-divider overflow-visible"
        isPressable
        onPress={() => onViewProfile && onViewProfile(id)}
      >
        <CardBody className="overflow-visible">
          <div className="flex flex-col gap-4">
            <div className="flex justify-between items-start">
              <div className="flex gap-3">
                {verified ? (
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
                    <Avatar
                      isBordered
                      color="primary"
                      src={avatar}
                      className="w-14 h-14"
                    />
                  </Badge>
                ) : (
                  <Avatar
                    src={avatar}
                    className="w-14 h-14"
                  />
                )}
                <div>
                  <h3 className="font-semibold text-lg">{name}</h3>
                  <div className="flex items-center gap-1 text-default-500 text-sm">
                    <span>{position}</span>
                    <span>•</span>
                    <span>{team}</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                  <span className="font-bold text-white">{rating}</span>
                </div>
                <span className="text-xs text-default-500 mt-1">Rating</span>
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-default-50 rounded-md p-2">
                <div className="font-bold">{stats.matches || 0}</div>
                <div className="text-xs text-default-500">Matches</div>
              </div>
              <div className="bg-default-50 rounded-md p-2">
                <div className="font-bold">{stats.goals || 0}</div>
                <div className="text-xs text-default-500">Goals</div>
              </div>
              <div className="bg-default-50 rounded-md p-2">
                <div className="font-bold">{stats.assists || 0}</div>
                <div className="text-xs text-default-500">Assists</div>
              </div>
            </div>
            
            <div className="flex justify-between gap-2">
              <Button 
                color="primary" 
                className="flex-1"
                startContent={<Icon icon="lucide:user" />}
                onPress={() => onViewProfile && onViewProfile(id)}
              >
                View Profile
              </Button>
              <Button
                isIconOnly
                variant="flat"
                color="primary"
                onPress={() => onAddToWatchlist && onAddToWatchlist(id)}
              >
                <Icon icon="lucide:bookmark-plus" />
              </Button>
            </div>
          </div>
        </CardBody>
      </Card>
    </motion.div>
  );
};

export default PlayerCard;