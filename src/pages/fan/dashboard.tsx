import React from "react";
import { motion } from "framer-motion";
import { Card, CardBody, CardHeader, Button, Tabs, Tab } from "@heroui/react";
import { Icon } from "@iconify/react";
import { useUser } from "../../context/user-context";

// Components
import VideoReelCard from "../../components/common/video-reel-card";
import PredictionCard from "../../components/common/prediction-card";
import NaijaCoinWidget from "../../components/common/naijacoin-widget";
import LevelProgressCard from "../../components/common/level-progress-card";
import TriviaCard from "../../components/fan/trivia-card";

const FanDashboard: React.FC = () => {
  const { user, addXp, addCoins } = useUser();
  const [activeTab, setActiveTab] = React.useState("feed");
  
  // Mock data
  const featuredVideos = [
    {
      id: "v1",
      title: "Amazing Free Kick Goal by Chukwu",
      thumbnailUrl: "https://img.heroui.chat/image/sports?w=600&h=400&u=301",
      duration: "0:45",
      views: 5240,
      likes: 389,
      playerName: "Chukwu Eze",
      playerAvatar: "https://img.heroui.chat/image/avatar?w=200&h=200&u=301"
    },
    {
      id: "v2",
      title: "Incredible Save by Goalkeeper Ibrahim",
      thumbnailUrl: "https://img.heroui.chat/image/sports?w=600&h=400&u=302",
      duration: "0:32",
      views: 3876,
      likes: 254,
      playerName: "Ibrahim Hassan",
      playerAvatar: "https://img.heroui.chat/image/avatar?w=200&h=200&u=302"
    },
    {
      id: "v3",
      title: "Dribbling Masterclass by Okonkwo",
      thumbnailUrl: "https://img.heroui.chat/image/sports?w=600&h=400&u=303",
      duration: "1:15",
      views: 7150,
      likes: 532,
      playerName: "David Okonkwo",
      playerAvatar: "https://img.heroui.chat/image/avatar?w=200&h=200&u=303"
    }
  ];
  
  const predictions = [
    {
      id: "p1",
      homeTeam: {
        name: "Lagos FC",
        logo: "https://img.heroui.chat/image/sports?w=100&h=100&u=401",
        odds: 1.8,
        votes: 1250
      },
      awayTeam: {
        name: "Abuja United",
        logo: "https://img.heroui.chat/image/sports?w=100&h=100&u=402",
        odds: 2.5,
        votes: 850
      },
      matchTime: "Today, 19:00",
      totalVotes: 2500,
      isLive: true
    },
    {
      id: "p2",
      homeTeam: {
        name: "Kano Stars",
        logo: "https://img.heroui.chat/image/sports?w=100&h=100&u=403",
        odds: 2.2,
        votes: 950
      },
      awayTeam: {
        name: "Enugu Rangers",
        logo: "https://img.heroui.chat/image/sports?w=100&h=100&u=404",
        odds: 1.9,
        votes: 1050
      },
      matchTime: "Tomorrow, 16:00",
      totalVotes: 2000,
      isLive: false
    }
  ];
  
  const triviaQuestion = {
    id: "q1",
    question: "Which Nigerian player won the African Footballer of the Year award the most times?",
    options: [
      "Jay-Jay Okocha",
      "Nwankwo Kanu",
      "Rashidi Yekini",
      "Victor Osimhen"
    ],
    correctAnswer: 1,
    explanation: "Nwankwo Kanu won the African Footballer of the Year award twice, in 1996 and 1999."
  };
  
  const levelRewards = [
    { icon: "lucide:badge", name: "Fan Badge", unlocked: true },
    { icon: "lucide:message-circle", name: "Comments", unlocked: true },
    { icon: "lucide:trophy", name: "Predictions", unlocked: false },
    { icon: "lucide:star", name: "Premium Content", unlocked: false }
  ];
  
  // Event handlers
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
  
  const handlePredictHome = (id: string) => {
    console.log("Predict home win for match:", id);
    // Deduct coins for prediction
    addCoins(-10);
    // Add XP for making a prediction
    addXp(15);
  };
  
  const handlePredictDraw = (id: string) => {
    console.log("Predict draw for match:", id);
    // Deduct coins for prediction
    addCoins(-10);
    // Add XP for making a prediction
    addXp(15);
  };
  
  const handlePredictAway = (id: string) => {
    console.log("Predict away win for match:", id);
    // Deduct coins for prediction
    addCoins(-10);
    // Add XP for making a prediction
    addXp(15);
  };
  
  const handleTriviaAnswer = (questionId: string, selectedOption: number, isCorrect: boolean) => {
    console.log("Trivia answer:", { questionId, selectedOption, isCorrect });
    
    if (isCorrect) {
      // Add coins and XP for correct answer
      addCoins(10);
      addXp(20);
    } else {
      // Add small amount of XP for participation
      addXp(5);
    }
  };
  
  const handleEarnMoreCoins = () => {
    console.log("Earn more coins");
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
            <h1 className="text-2xl font-bold">Fan Dashboard</h1>
            <p className="text-default-500">Stay connected with Nigerian football</p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="flat"
              color="primary"
              startContent={<Icon icon="lucide:users" />}
            >
              Join Fan Club
            </Button>
            <Button
              color="primary"
              startContent={<Icon icon="lucide:trophy" />}
            >
              Predictions
            </Button>
          </div>
        </div>
      </motion.div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Tabs 
            aria-label="Fan Dashboard Tabs" 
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
              key="feed"
              title={
                <div className="flex items-center gap-2">
                  <Icon icon="lucide:layout-grid" />
                  <span>Feed</span>
                </div>
              }
            >
              <div className="mt-6 grid grid-cols-1 gap-6">
                <Card className="border border-divider">
                  <CardHeader className="flex justify-between items-center">
                    <div>
                      <h3 className="text-lg font-semibold">Featured Videos</h3>
                      <p className="text-default-500 text-sm">Top highlights from Nigerian talent</p>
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
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {featuredVideos.map((video) => (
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
                      <h3 className="text-lg font-semibold">Match Predictions</h3>
                      <p className="text-default-500 text-sm">Predict and win NaijaCoins</p>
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
                      {predictions.map((prediction) => (
                        <PredictionCard
                          key={prediction.id}
                          id={prediction.id}
                          homeTeam={prediction.homeTeam}
                          awayTeam={prediction.awayTeam}
                          matchTime={prediction.matchTime}
                          totalVotes={prediction.totalVotes}
                          isLive={prediction.isLive}
                          onPredictHome={handlePredictHome}
                          onPredictDraw={handlePredictDraw}
                          onPredictAway={handlePredictAway}
                        />
                      ))}
                    </div>
                  </CardBody>
                </Card>
                
                <TriviaCard 
                  question={triviaQuestion}
                  onAnswer={handleTriviaAnswer}
                />
              </div>
            </Tab>
            <Tab
              key="predictions"
              title={
                <div className="flex items-center gap-2">
                  <Icon icon="lucide:trophy" />
                  <span>Predictions</span>
                </div>
              }
            >
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                {predictions.map((prediction) => (
                  <PredictionCard
                    key={prediction.id}
                    id={prediction.id}
                    homeTeam={prediction.homeTeam}
                    awayTeam={prediction.awayTeam}
                    matchTime={prediction.matchTime}
                    totalVotes={prediction.totalVotes}
                    isLive={prediction.isLive}
                    onPredictHome={handlePredictHome}
                    onPredictDraw={handlePredictDraw}
                    onPredictAway={handlePredictAway}
                  />
                ))}
                
                <Card className="border border-divider border-dashed flex flex-col items-center justify-center p-6">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Icon icon="lucide:trophy" className="text-primary text-2xl" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">More Matches Coming Soon</h3>
                  <p className="text-default-500 text-sm text-center mb-4">
                    Check back later for more prediction opportunities
                  </p>
                  <Button 
                    color="primary"
                    variant="flat"
                    startContent={<Icon icon="lucide:bell" />}
                  >
                    Get Notified
                  </Button>
                </Card>
              </div>
            </Tab>
            <Tab
              key="learn"
              title={
                <div className="flex items-center gap-2">
                  <Icon icon="lucide:book-open" />
                  <span>Learn</span>
                </div>
              }
            >
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border border-divider">
                  <CardBody>
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold text-lg">Tactics Lab</h3>
                        <Icon icon="lucide:layout" className="text-primary" />
                      </div>
                      
                      <img 
                        src="https://img.heroui.chat/image/sports?w=600&h=400&u=501" 
                        alt="Football Tactics" 
                        className="w-full rounded-lg"
                      />
                      
                      <div>
                        <h4 className="font-medium">4-3-3 Formation</h4>
                        <p className="text-default-500 text-sm mt-1">
                          Learn about the popular 4-3-3 formation used by many top teams, 
                          its strengths, weaknesses, and key player roles.
                        </p>
                      </div>
                      
                      <Button 
                        color="primary" 
                        variant="flat"
                        className="w-full"
                        endContent={<Icon icon="lucide:chevron-right" />}
                      >
                        Learn More
                      </Button>
                    </div>
                  </CardBody>
                </Card>
                
                <Card className="border border-divider">
                  <CardBody>
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold text-lg">Football Glossary</h3>
                        <Icon icon="lucide:book" className="text-primary" />
                      </div>
                      
                      <div className="flex flex-col gap-3">
                        <div className="p-3 rounded-lg bg-default-50">
                          <h4 className="font-medium">False Nine</h4>
                          <p className="text-default-500 text-sm mt-1">
                            A center forward who drops deep into midfield, creating space for wingers to attack.
                          </p>
                        </div>
                        
                        <div className="p-3 rounded-lg bg-default-50">
                          <h4 className="font-medium">Gegenpressing</h4>
                          <p className="text-default-500 text-sm mt-1">
                            A tactic where teams immediately press after losing possession to win the ball back quickly.
                          </p>
                        </div>
                        
                        <div className="p-3 rounded-lg bg-default-50">
                          <h4 className="font-medium">Tiki-Taka</h4>
                          <p className="text-default-500 text-sm mt-1">
                            A style of play involving short passing and movement to maintain possession.
                          </p>
                        </div>
                      </div>
                      
                      <Button 
                        color="primary" 
                        variant="flat"
                        className="w-full"
                        endContent={<Icon icon="lucide:chevron-right" />}
                      >
                        View Full Glossary
                      </Button>
                    </div>
                  </CardBody>
                </Card>
              </div>
            </Tab>
            <Tab
              key="clubs"
              title={
                <div className="flex items-center gap-2">
                  <Icon icon="lucide:users" />
                  <span>Fan Clubs</span>
                </div>
              }
            >
              <div className="mt-6 flex flex-col items-center justify-center py-12">
                <Icon icon="lucide:users" className="text-6xl text-default-300 mb-4" />
                <h3 className="text-xl font-semibold mb-2">Join a Fan Club</h3>
                <p className="text-default-500 mb-6 text-center max-w-md">
                  Connect with other fans, discuss matches, and participate in exclusive events.
                </p>
                <Button 
                  color="primary"
                  startContent={<Icon icon="lucide:plus" />}
                >
                  Browse Fan Clubs
                </Button>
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
                  <h3 className="font-semibold">Leaderboard</h3>
                  <Icon icon="lucide:bar-chart-2" className="text-primary" />
                </div>
                
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between p-2 rounded-lg bg-primary/10">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                        <span className="text-white font-bold">1</span>
                      </div>
                      <div>
                        <h4 className="font-medium">Chidi Okonkwo</h4>
                        <p className="text-xs text-default-500">Level 12 • 5,240 XP</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="naijacoin">₦</div>
                      <span>1,250</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between p-2 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                        <span className="text-white font-bold">2</span>
                      </div>
                      <div>
                        <h4 className="font-medium">Amina Bello</h4>
                        <p className="text-xs text-default-500">Level 10 • 4,890 XP</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="naijacoin">₦</div>
                      <span>980</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between p-2 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-warning flex items-center justify-center">
                        <span className="text-black font-bold">3</span>
                      </div>
                      <div>
                        <h4 className="font-medium">Tunde Bakare</h4>
                        <p className="text-xs text-default-500">Level 9 • 4,560 XP</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="naijacoin">₦</div>
                      <span>850</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between p-2 rounded-lg bg-default-50">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-default-200 flex items-center justify-center">
                        <span className="font-bold">24</span>
                      </div>
                      <div>
                        <h4 className="font-medium">You</h4>
                        <p className="text-xs text-default-500">Level {user.stats.level} • {user.stats.xp} XP</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="naijacoin">₦</div>
                      <span>{user.stats.coins}</span>
                    </div>
                  </div>
                </div>
                
                <Button 
                  variant="flat" 
                  color="primary"
                  className="w-full"
                  endContent={<Icon icon="lucide:chevron-right" />}
                >
                  View Full Leaderboard
                </Button>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default FanDashboard;