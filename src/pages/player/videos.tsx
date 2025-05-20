import React from "react";
import { motion } from "framer-motion";
import { Card, CardBody, CardHeader, Button, Tabs, Tab } from "@heroui/react";
import { Icon } from "@iconify/react";
import { useUser } from "../../context/user-context";

// Components
import VideoUploadCard from "../../components/player/video-upload-card";
import VideoReelCard from "../../components/common/video-reel-card";

const PlayerVideos: React.FC = () => {
  const { user, addXp } = useUser();
  const [activeTab, setActiveTab] = React.useState("all");
  
  // Mock data
  const videos = [
    {
      id: "v1",
      title: "Match Highlights vs Lagos City FC",
      thumbnailUrl: "https://img.heroui.chat/image/sports?w=600&h=400&u=1",
      duration: "2:45",
      views: 1240,
      likes: 89,
      playerName: user?.name || "Player",
      playerAvatar: user?.avatar || "",
      category: "match"
    },
    {
      id: "v2",
      title: "Training Session - Free Kicks and Penalties",
      thumbnailUrl: "https://img.heroui.chat/image/sports?w=600&h=400&u=2",
      duration: "3:12",
      views: 876,
      likes: 54,
      playerName: user?.name || "Player",
      playerAvatar: user?.avatar || "",
      category: "training"
    },
    {
      id: "v3",
      title: "Skills Compilation - 2023 Season",
      thumbnailUrl: "https://img.heroui.chat/image/sports?w=600&h=400&u=3",
      duration: "4:30",
      views: 2150,
      likes: 132,
      playerName: user?.name || "Player",
      playerAvatar: user?.avatar || "",
      category: "skills"
    },
    {
      id: "v4",
      title: "Match Highlights vs Abuja United",
      thumbnailUrl: "https://img.heroui.chat/image/sports?w=600&h=400&u=4",
      duration: "3:05",
      views: 980,
      likes: 76,
      playerName: user?.name || "Player",
      playerAvatar: user?.avatar || "",
      category: "match"
    },
    {
      id: "v5",
      title: "Speed and Agility Training Session",
      thumbnailUrl: "https://img.heroui.chat/image/sports?w=600&h=400&u=5",
      duration: "2:30",
      views: 750,
      likes: 42,
      playerName: user?.name || "Player",
      playerAvatar: user?.avatar || "",
      category: "training"
    },
    {
      id: "v6",
      title: "Best Goals - 2023 Season",
      thumbnailUrl: "https://img.heroui.chat/image/sports?w=600&h=400&u=6",
      duration: "3:45",
      views: 1850,
      likes: 124,
      playerName: user?.name || "Player",
      playerAvatar: user?.avatar || "",
      category: "skills"
    }
  ];
  
  // Filter videos based on active tab
  const filteredVideos = activeTab === "all" 
    ? videos 
    : videos.filter(video => video.category === activeTab);
  
  // Event handlers
  const handleVideoUpload = (file: File, title: string, description: string) => {
    console.log("Uploading video:", { file, title, description });
    // Add XP for uploading a video
    addXp(50);
  };
  
  const handleVideoPlay = (id: string) => {
    console.log("Playing video:", id);
  };
  
  const handleVideoLike = (id: string) => {
    console.log("Liked video:", id);
    // Add XP for engagement
    addXp(5);
  };
  
  const handleVideoComment = (id: string) => {
    console.log("Comment on video:", id);
  };
  
  const handleVideoShare = (id: string) => {
    console.log("Shared video:", id);
    // Add XP for sharing
    addXp(10);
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
            <h1 className="text-2xl font-bold">My Videos</h1>
            <p className="text-default-500">Upload and manage your football videos</p>
          </div>
          <Button
            color="primary"
            startContent={<Icon icon="lucide:upload" />}
          >
            Upload New Video
          </Button>
        </div>
      </motion.div>
      
      <VideoUploadCard onUpload={handleVideoUpload} />
      
      <Card className="border border-divider">
        <CardHeader className="flex justify-between items-center">
          <h2 className="text-lg font-semibold">Video Library</h2>
          <div className="flex items-center gap-2">
            <span className="text-default-500 text-sm">{videos.length} videos</span>
          </div>
        </CardHeader>
        
        <CardBody>
          <Tabs 
            aria-label="Video Categories" 
            selectedKey={activeTab}
            onSelectionChange={setActiveTab as any}
            color="primary"
            variant="underlined"
            classNames={{
              tabList: "gap-6",
              cursor: "w-full bg-primary",
              tab: "max-w-fit px-0 h-12",
            }}
          >
            <Tab
              key="all"
              title={
                <div className="flex items-center gap-2">
                  <Icon icon="lucide:layers" />
                  <span>All Videos</span>
                </div>
              }
            />
            <Tab
              key="match"
              title={
                <div className="flex items-center gap-2">
                  <Icon icon="lucide:tv" />
                  <span>Match Highlights</span>
                </div>
              }
            />
            <Tab
              key="training"
              title={
                <div className="flex items-center gap-2">
                  <Icon icon="lucide:dumbbell" />
                  <span>Training</span>
                </div>
              }
            />
            <Tab
              key="skills"
              title={
                <div className="flex items-center gap-2">
                  <Icon icon="lucide:sparkles" />
                  <span>Skills</span>
                </div>
              }
            />
          </Tabs>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
            {filteredVideos.map((video) => (
              <VideoReelCard
                key={video.id}
                id={video.id}
                title={video.title}
                thumbnailUrl={video.thumbnailUrl}
                duration={video.duration}
                views={video.views}
                likes={video.likes}
                playerName={video.playerName}
                playerAvatar={video.playerAvatar}
                onPlay={handleVideoPlay}
                onLike={handleVideoLike}
                onComment={handleVideoComment}
                onShare={handleVideoShare}
              />
            ))}
          </div>
          
          {filteredVideos.length === 0 && (
            <div className="flex flex-col items-center justify-center py-12">
              <Icon icon="lucide:video-off" className="text-6xl text-default-300 mb-4" />
              <h3 className="text-xl font-semibold mb-2">No Videos Found</h3>
              <p className="text-default-500 mb-6 text-center max-w-md">
                You don't have any {activeTab !== "all" ? activeTab : ""} videos yet. Upload your first video to showcase your skills.
              </p>
              <Button 
                color="primary"
                startContent={<Icon icon="lucide:upload" />}
              >
                Upload Video
              </Button>
            </div>
          )}
        </CardBody>
      </Card>
      
      <Card className="border border-divider">
        <CardHeader>
          <h2 className="text-lg font-semibold">Video Performance</h2>
        </CardHeader>
        <CardBody>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-default-50 p-4 rounded-lg text-center">
              <div className="text-3xl font-bold">{videos.length}</div>
              <div className="text-sm text-default-500">Total Videos</div>
            </div>
            <div className="bg-default-50 p-4 rounded-lg text-center">
              <div className="text-3xl font-bold">
                {videos.reduce((sum, video) => sum + video.views, 0).toLocaleString()}
              </div>
              <div className="text-sm text-default-500">Total Views</div>
            </div>
            <div className="bg-default-50 p-4 rounded-lg text-center">
              <div className="text-3xl font-bold">
                {videos.reduce((sum, video) => sum + video.likes, 0).toLocaleString()}
              </div>
              <div className="text-sm text-default-500">Total Likes</div>
            </div>
            <div className="bg-default-50 p-4 rounded-lg text-center">
              <div className="text-3xl font-bold">12</div>
              <div className="text-sm text-default-500">Scout Views</div>
            </div>
          </div>
          
          <div className="mt-6">
            <h3 className="text-md font-semibold mb-3">Top Performing Videos</h3>
            <div className="flex flex-col gap-3">
              {videos
                .sort((a, b) => b.views - a.views)
                .slice(0, 3)
                .map((video, index) => (
                  <div key={video.id} className="flex items-center gap-3 p-3 rounded-lg hover:bg-default-50">
                    <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-white text-sm">
                      {index + 1}
                    </div>
                    <div className="w-20 h-12 relative flex-shrink-0">
                      <img 
                        src={video.thumbnailUrl} 
                        alt={video.title} 
                        className="w-full h-full object-cover rounded"
                      />
                      <div className="absolute bottom-0 right-0 bg-black/70 text-white text-xs px-1 rounded">
                        {video.duration}
                      </div>
                    </div>
                    <div className="flex-grow">
                      <h4 className="font-medium text-sm line-clamp-1">{video.title}</h4>
                      <div className="flex items-center gap-2 text-xs text-default-500">
                        <div className="flex items-center gap-1">
                          <Icon icon="lucide:eye" size={12} />
                          <span>{video.views.toLocaleString()}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Icon icon="lucide:heart" size={12} />
                          <span>{video.likes}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </CardBody>
      </Card>
    </div>
  );
};

export default PlayerVideos;