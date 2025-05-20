import React from "react";
import { motion } from "framer-motion";
import { Card, CardBody, CardFooter, Avatar, Button } from "@heroui/react";
import { Icon } from "@iconify/react";

interface VideoReelCardProps {
  id: string;
  title: string;
  thumbnailUrl: string;
  duration: string;
  views: number;
  likes: number;
  playerName: string;
  playerAvatar: string;
  onPlay: (id: string) => void;
  onLike: (id: string) => void;
  onComment: (id: string) => void;
  onShare: (id: string) => void;
}

const VideoReelCard: React.FC<VideoReelCardProps> = ({
  id,
  title,
  thumbnailUrl,
  duration,
  views,
  likes,
  playerName,
  playerAvatar,
  onPlay,
  onLike,
  onComment,
  onShare
}) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      <Card className="border border-divider overflow-hidden">
        <div className="relative cursor-pointer" onClick={() => onPlay(id)}>
          <img 
            src={thumbnailUrl} 
            alt={title}
            className="w-full aspect-video object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-center justify-center">
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="w-12 h-12 rounded-full bg-primary/80 flex items-center justify-center"
            >
              <Icon icon="lucide:play" className="text-white text-xl" />
            </motion.div>
          </div>
          <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
            {duration}
          </div>
        </div>
        
        <CardBody className="p-3">
          <h3 className="font-semibold line-clamp-2">{title}</h3>
          <div className="flex items-center gap-2 mt-2">
            <Avatar src={playerAvatar} size="sm" />
            <span className="text-sm">{playerName}</span>
          </div>
          <div className="flex items-center gap-3 mt-2 text-xs text-default-500">
            <div className="flex items-center gap-1">
              <Icon icon="lucide:eye" />
              <span>{formatNumber(views)} views</span>
            </div>
            <div className="flex items-center gap-1">
              <Icon icon="lucide:heart" />
              <span>{formatNumber(likes)}</span>
            </div>
          </div>
        </CardBody>
        
        <CardFooter className="border-t border-divider p-2">
          <div className="flex justify-between w-full">
            <Button 
              variant="light" 
              size="sm" 
              startContent={<Icon icon="lucide:heart" />}
              onPress={() => onLike(id)}
            >
              Like
            </Button>
            <Button 
              variant="light" 
              size="sm" 
              startContent={<Icon icon="lucide:message-circle" />}
              onPress={() => onComment(id)}
            >
              Comment
            </Button>
            <Button 
              variant="light" 
              size="sm" 
              startContent={<Icon icon="lucide:share" />}
              onPress={() => onShare(id)}
            >
              Share
            </Button>
          </div>
        </CardFooter>
      </Card>
    </motion.div>
  );
};

// Helper function to format numbers
const formatNumber = (num: number): string => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
};

export default VideoReelCard;