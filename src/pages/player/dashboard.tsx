import React from "react";
import { motion } from "framer-motion";
import { Card, CardBody, CardHeader, Tabs, Tab, Button } from "@heroui/react";
import { Icon } from "@iconify/react";
import { useUser } from "../../context/user-context";

// Components
import StatCard from "../../components/common/stats-card";
import PerformanceChart from "../../components/player/performance-chart";
import VideoUploadCard from "../../components/player/video-upload-card";
import VideoReelCard from "../../components/common/video-reel-card";
import TrialCard from "../../components/common/trial-card";
import NaijaCoinWidget from "../../components/common/naijacoin-widget";
import LevelProgressCard from "../../components/common/level-progress-card";

const PlayerDashboard: React.FC = () => {
  const { user, addXp, addCoins } = useUser();
  const [activeTab, setActiveTab] = React.useState("overview");
  
  // Mock data
  const recentVideos = [
    {
      id: "v1",
      title: "Match Highlights vs Lagos City FC",
      thumbnailUrl: "https://img.heroui.chat/image/sports?w=600&h=400&u=1",
      duration: "2:45",
      views: 1240,
      likes: 89,
      playerName: user?.name || "Player",
      playerAvatar: user?.avatar || ""
    },
    {
      id: "v2",
      title: "Training Session - Free Kicks and Penalties",
      thumbnailUrl: "https://img.heroui.chat/image/sports?w=600&h=400&u=2",
      duration: "3:12",
      views: 876,
      likes: 54,
      playerName: user?.name || "Player",
      playerAvatar: user?.avatar || ""
    },
    {
      id: "v3",
      title: "Skills Compilation - 2023 Season",
      thumbnailUrl: "https://img.heroui.chat/image/sports?w=600&h=400&u=3",
      duration: "4:30",
      views: 2150,
      likes: 132,
      playerName: user?.name || "Player",
      playerAvatar: user?.avatar || ""
    }
  ];
  
  const upcomingTrials = [
    {
      id: "t1",
      title: "Lagos FC Open Trials",
      academy: "Lagos Football Club",
      location: "Lagos, Nigeria",
      date: "June 15, 2024",
      positions: ["Midfielder", "Forward"],
      ageRange: "16-19",
      isVerified: true,
      isFeatured: true
    },
    {
      id: "t2",
      title: "Abuja United Academy Tryouts",
      academy: "Abuja United Academy",
      location: "Abuja, Nigeria",
      date: "June 22, 2024",
      positions: ["Goalkeeper", "Defender"],
      ageRange: "14-17",
      isVerified: true,
      isFeatured: false
    }
  ];
  
  const levelRewards = [
    { icon: "lucide:badge", name: "Bronze Badge", unlocked: true },
    { icon: "lucide:message-circle", name: "Chat Access", unlocked: true },
    { icon: "lucide:video", name: "Video Upload", unlocked: false },
    { icon: "lucide:star", name: "Premium Trial", unlocked: false }
  ];
  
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
  
  const handleTrialApply = (id: string) => {
    console.log("Applied to trial:", id);
    // Add XP for applying to a trial
    addXp(20);
  };
  
  const handleTrialSave = (id: string) => {
    console.log("Saved trial:", id);
  };
  
  const handleTrialShare = (id: string) => {
    console.log("Shared trial:", id);
  };
  
  const handleEarnMoreCoins = () => {
    console.log("Earn more coins");
    // For demo purposes, add some coins
    addCoins(10);
  };
  
  const handleViewAllRewards = () => {
    console.log("View all rewards");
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
            <h1 className="text-2xl font-bold">Player Dashboard</h1>
            <p className="text-default-500">Welcome back, {user.name}</p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="flat"
              color="primary"
              startContent={<Icon icon="lucide:video" />}
            >
              Upload Video
            </Button>
            <Button
              color="primary"
              startContent={<Icon icon="lucide:search" />}
            >
              Find Trials
            </Button>
          </div>
        </div>
      </motion.div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          title="Overall Rating"
          value={user.stats.rating?.toString() || "0.0"}
          icon="lucide:star"
          color="warning"
          change={{ value: 0.3, isPositive: true }}
        />
        <StatCard
          title="Matches Played"
          value={user.stats.matches?.toString() || "0"}
          icon="lucide:activity"
          color="primary"
        />
        <StatCard
          title="Goals Scored"
          value={user.stats.goals?.toString() || "0"}
          icon="lucide:target"
          color="success"
        />
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Tabs 
            aria-label="Player Dashboard Tabs" 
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
              key="overview"
              title={
                <div className="flex items-center gap-2">
                  <Icon icon="lucide:layout-dashboard" />
                  <span>Overview</span>
                </div>
              }
            >
              <div className="mt-6 grid grid-cols-1 gap-6">
                <PerformanceChart />
                
                <Card className="border border-divider">
                  <CardHeader className="flex justify-between items-center">
                    <div>
                      <h3 className="text-lg font-semibold">Recent Videos</h3>
                      <p className="text-default-500 text-sm">Your latest uploads</p>
                    </div>
                    <Button
                      variant="flat"
                      color="primary"
                      endContent={<Icon icon="lucide:chevron-right" />}
                    >
                      View All
                    </Button>
                  </CardHeader>
                  <CardBody>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {recentVideos.slice(0, 2).map((video) => (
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
                  </CardBody>
                </Card>
                
                <Card className="border border-divider">
                  <CardHeader className="flex justify-between items-center">
                    <div>
                      <h3 className="text-lg font-semibold">Upcoming Trials</h3>
                      <p className="text-default-500 text-sm">Opportunities for you</p>
                    </div>
                    <Button
                      variant="flat"
                      color="primary"
                      endContent={<Icon icon="lucide:chevron-right" />}
                    >
                      View All
                    </Button>
                  </CardHeader>
                  <CardBody>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {upcomingTrials.map((trial) => (
                        <TrialCard
                          key={trial.id}
                          id={trial.id}
                          title={trial.title}
                          academy={trial.academy}
                          location={trial.location}
                          date={trial.date}
                          positions={trial.positions}
                          ageRange={trial.ageRange}
                          isVerified={trial.isVerified}
                          isFeatured={trial.isFeatured}
                          onApply={handleTrialApply}
                          onSave={handleTrialSave}
                          onShare={handleTrialShare}
                        />
                      ))}
                    </div>
                  </CardBody>
                </Card>
              </div>
            </Tab>
            <Tab
              key="videos"
              title={
                <div className="flex items-center gap-2">
                  <Icon icon="lucide:video" />
                  <span>Videos</span>
                </div>
              }
            >
              <div className="mt-6 grid grid-cols-1 gap-6">
                <VideoUploadCard onUpload={handleVideoUpload} />
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {recentVideos.map((video) => (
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
              </div>
            </Tab>
            <Tab
              key="trials"
              title={
                <div className="flex items-center gap-2">
                  <Icon icon="lucide:clipboard-check" />
                  <span>Trials</span>
                </div>
              }
            >
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                {upcomingTrials.map((trial) => (
                  <TrialCard
                    key={trial.id}
                    id={trial.id}
                    title={trial.title}
                    academy={trial.academy}
                    location={trial.location}
                    date={trial.date}
                    positions={trial.positions}
                    ageRange={trial.ageRange}
                    isVerified={trial.isVerified}
                    isFeatured={trial.isFeatured}
                    onApply={handleTrialApply}
                    onSave={handleTrialSave}
                    onShare={handleTrialShare}
                  />
                ))}
              </div>
            </Tab>
            <Tab
              key="analytics"
              title={
                <div className="flex items-center gap-2">
                  <Icon icon="lucide:bar-chart-2" />
                  <span>Analytics</span>
                </div>
              }
            >
              <div className="mt-6">
                <PerformanceChart />
              </div>
            </Tab>
          </Tabs>
        </div>
        
        <div className="flex flex-col gap-6">
          <NaijaCoinWidget
            coins={user.stats.coins || 0}
            dailyGoal={50}
            dailyProgress={25}
            onEarnMore={handleEarnMoreCoins}
          />
          
          <LevelProgressCard
            level={user.stats.level || 1}
            xp={user.stats.xp || 0}
            xpToNextLevel={1000}
            rewards={levelRewards}
            onViewAllRewards={handleViewAllRewards}
          />
          
          <Card className="border border-divider">
            <CardBody>
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">Quick Actions</h3>
                  <Icon icon="lucide:zap" className="text-warning" />
                </div>
                
                <div className="flex flex-col gap-2">
                  <Button
                    variant="flat"
                    startContent={<Icon icon="lucide:message-circle" />}
                    className="justify-start"
                  >
                    Message Scouts
                  </Button>
                  <Button
                    variant="flat"
                    startContent={<Icon icon="lucide:video" />}
                    className="justify-start"
                  >
                    Upload New Video
                  </Button>
                  <Button
                    variant="flat"
                    startContent={<Icon icon="lucide:search" />}
                    className="justify-start"
                  >
                    Find Trials
                  </Button>
                  <Button
                    variant="flat"
                    startContent={<Icon icon="lucide:book-open" />}
                    className="justify-start"
                  >
                    Training Tips
                  </Button>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default PlayerDashboard;