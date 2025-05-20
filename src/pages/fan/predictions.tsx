import React from "react";
import { motion } from "framer-motion";
import { Card, CardBody, CardHeader, Button, Tabs, Tab } from "@heroui/react";
import { Icon } from "@iconify/react";
import { useUser } from "../../context/user-context";

// Components
import PredictionCard from "../../components/common/prediction-card";
import NaijaCoinWidget from "../../components/common/naijacoin-widget";

const FanPredictions: React.FC = () => {
  const { user, addXp, addCoins } = useUser();
  const [activeTab, setActiveTab] = React.useState("upcoming");
  
  // Mock data
  const upcomingMatches = [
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
    },
    {
      id: "p3",
      homeTeam: {
        name: "Port Harcourt City",
        logo: "https://img.heroui.chat/image/sports?w=100&h=100&u=405",
        odds: 1.5,
        votes: 1450
      },
      awayTeam: {
        name: "Calabar United",
        logo: "https://img.heroui.chat/image/sports?w=100&h=100&u=406",
        odds: 2.8,
        votes: 650
      },
      matchTime: "Tomorrow, 19:30",
      totalVotes: 2100,
      isLive: false
    },
    {
      id: "p4",
      homeTeam: {
        name: "Ibadan FC",
        logo: "https://img.heroui.chat/image/sports?w=100&h=100&u=407",
        odds: 2.0,
        votes: 1050
      },
      awayTeam: {
        name: "Benin City Academy",
        logo: "https://img.heroui.chat/image/sports?w=100&h=100&u=408",
        odds: 2.1,
        votes: 950
      },
      matchTime: "Saturday, 15:00",
      totalVotes: 2000,
      isLive: false
    }
  ];
  
  const myPredictions = [
    {
      id: "mp1",
      homeTeam: {
        name: "Lagos FC",
        logo: "https://img.heroui.chat/image/sports?w=100&h=100&u=401",
        score: 2
      },
      awayTeam: {
        name: "Abuja United",
        logo: "https://img.heroui.chat/image/sports?w=100&h=100&u=402",
        score: 1
      },
      prediction: "home",
      result: "pending",
      coinsWagered: 20,
      potentialWin: 36,
      matchTime: "Today, 19:00"
    },
    {
      id: "mp2",
      homeTeam: {
        name: "Kano Stars",
        logo: "https://img.heroui.chat/image/sports?w=100&h=100&u=403",
        score: 1
      },
      awayTeam: {
        name: "Enugu Rangers",
        logo: "https://img.heroui.chat/image/sports?w=100&h=100&u=404",
        score: 1
      },
      prediction: "draw",
      result: "pending",
      coinsWagered: 15,
      potentialWin: 45,
      matchTime: "Tomorrow, 16:00"
    }
  ];
  
  const pastPredictions = [
    {
      id: "pp1",
      homeTeam: {
        name: "Ibadan FC",
        logo: "https://img.heroui.chat/image/sports?w=100&h=100&u=407",
        score: 3
      },
      awayTeam: {
        name: "Benin City Academy",
        logo: "https://img.heroui.chat/image/sports?w=100&h=100&u=408",
        score: 1
      },
      prediction: "home",
      result: "won",
      coinsWagered: 25,
      coinsWon: 45,
      matchTime: "Last Sunday"
    },
    {
      id: "pp2",
      homeTeam: {
        name: "Port Harcourt City",
        logo: "https://img.heroui.chat/image/sports?w=100&h=100&u=405",
        score: 0
      },
      awayTeam: {
        name: "Calabar United",
        logo: "https://img.heroui.chat/image/sports?w=100&h=100&u=406",
        score: 2
      },
      prediction: "home",
      result: "lost",
      coinsWagered: 20,
      coinsWon: 0,
      matchTime: "Last Saturday"
    },
    {
      id: "pp3",
      homeTeam: {
        name: "Lagos FC",
        logo: "https://img.heroui.chat/image/sports?w=100&h=100&u=401",
        score: 2
      },
      awayTeam: {
        name: "Kano Stars",
        logo: "https://img.heroui.chat/image/sports?w=100&h=100&u=403",
        score: 2
      },
      prediction: "draw",
      result: "won",
      coinsWagered: 15,
      coinsWon: 45,
      matchTime: "Last Wednesday"
    }
  ];
  
  // Event handlers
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
  
  const handleEarnMoreCoins = () => {
    console.log("Earn more coins");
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
            <h1 className="text-2xl font-bold">Match Predictions</h1>
            <p className="text-default-500">Predict match outcomes and win NaijaCoins</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 bg-warning/10 px-3 py-1 rounded-full">
              <div className="naijacoin">₦</div>
              <span className="font-semibold">{user.stats.coins}</span>
            </div>
            <Button
              color="warning"
              variant="flat"
              startContent={<Icon icon="lucide:plus" />}
              onPress={handleEarnMoreCoins}
            >
              Get Coins
            </Button>
          </div>
        </div>
      </motion.div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Tabs 
            aria-label="Prediction Tabs" 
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
              key="upcoming"
              title={
                <div className="flex items-center gap-2">
                  <Icon icon="lucide:calendar" />
                  <span>Upcoming Matches</span>
                </div>
              }
            >
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                {upcomingMatches.map((prediction) => (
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
            </Tab>
            
            <Tab
              key="my-predictions"
              title={
                <div className="flex items-center gap-2">
                  <Icon icon="lucide:bookmark" />
                  <span>My Predictions</span>
                </div>
              }
            >
              <div className="mt-6">
                <h3 className="text-lg font-semibold mb-4">Active Predictions</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  {myPredictions.map((prediction) => (
                    <Card key={prediction.id} className="border border-divider">
                      <CardBody>
                        <div className="flex flex-col gap-4">
                          <div className="flex justify-between items-center">
                            <div className="flex flex-col items-center gap-2 w-1/3">
                              <img src={prediction.homeTeam.logo} alt={prediction.homeTeam.name} className="w-12 h-12 object-contain" />
                              <h3 className="font-semibold text-center">{prediction.homeTeam.name}</h3>
                            </div>
                            
                            <div className="flex flex-col items-center w-1/3">
                              <div className="text-xl font-anton">VS</div>
                              <div className="text-xs text-default-500 mt-2">{prediction.matchTime}</div>
                            </div>
                            
                            <div className="flex flex-col items-center gap-2 w-1/3">
                              <img src={prediction.awayTeam.logo} alt={prediction.awayTeam.name} className="w-12 h-12 object-contain" />
                              <h3 className="font-semibold text-center">{prediction.awayTeam.name}</h3>
                            </div>
                          </div>
                          
                          <div className="flex justify-between items-center p-3 bg-default-50 rounded-lg">
                            <div>
                              <div className="text-sm text-default-500">Your Prediction</div>
                              <div className="font-medium">
                                {prediction.prediction === "home" ? prediction.homeTeam.name : 
                                 prediction.prediction === "away" ? prediction.awayTeam.name : "Draw"}
                              </div>
                            </div>
                            <div>
                              <div className="text-sm text-default-500">Potential Win</div>
                              <div className="font-medium text-warning flex items-center gap-1">
                                <div className="naijacoin text-xs">₦</div>
                                <span>{prediction.potentialWin}</span>
                              </div>
                            </div>
                            <div>
                              <div className="text-sm text-default-500">Wagered</div>
                              <div className="font-medium flex items-center gap-1">
                                <div className="naijacoin text-xs">₦</div>
                                <span>{prediction.coinsWagered}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardBody>
                    </Card>
                  ))}
                </div>
                
                <h3 className="text-lg font-semibold mb-4">Past Predictions</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {pastPredictions.map((prediction) => (
                    <Card 
                      key={prediction.id} 
                      className={`border ${prediction.result === "won" ? "border-success" : prediction.result === "lost" ? "border-danger" : "border-divider"}`}
                    >
                      <CardBody>
                        <div className="flex flex-col gap-4">
                          <div className="flex justify-between items-center">
                            <div className="flex flex-col items-center gap-2 w-2/5">
                              <img src={prediction.homeTeam.logo} alt={prediction.homeTeam.name} className="w-12 h-12 object-contain" />
                              <h3 className="font-semibold text-center">{prediction.homeTeam.name}</h3>
                            </div>
                            
                            <div className="flex flex-col items-center w-1/5">
                              <div className="text-xl font-bold">
                                {prediction.homeTeam.score} - {prediction.awayTeam.score}
                              </div>
                              <div className="text-xs text-default-500 mt-2">{prediction.matchTime}</div>
                            </div>
                            
                            <div className="flex flex-col items-center gap-2 w-2/5">
                              <img src={prediction.awayTeam.logo} alt={prediction.awayTeam.name} className="w-12 h-12 object-contain" />
                              <h3 className="font-semibold text-center">{prediction.awayTeam.name}</h3>
                            </div>
                          </div>
                          
                          <div className="flex justify-between items-center p-3 bg-default-50 rounded-lg">
                            <div>
                              <div className="text-sm text-default-500">Your Prediction</div>
                              <div className="font-medium">
                                {prediction.prediction === "home" ? prediction.homeTeam.name : 
                                 prediction.prediction === "away" ? prediction.awayTeam.name : "Draw"}
                              </div>
                            </div>
                            <div>
                              <div className="text-sm text-default-500">Result</div>
                              <div className={`font-medium ${prediction.result === "won" ? "text-success" : "text-danger"}`}>
                                {prediction.result === "won" ? "Won" : "Lost"}
                              </div>
                            </div>
                            <div>
                              <div className="text-sm text-default-500">
                                {prediction.result === "won" ? "Won" : "Wagered"}
                              </div>
                              <div className={`font-medium flex items-center gap-1 ${prediction.result === "won" ? "text-success" : ""}`}>
                                <div className="naijacoin text-xs">₦</div>
                                <span>{prediction.result === "won" ? prediction.coinsWon : prediction.coinsWagered}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardBody>
                    </Card>
                  ))}
                </div>
              </div>
            </Tab>
            
            <Tab
              key="leaderboard"
              title={
                <div className="flex items-center gap-2">
                  <Icon icon="lucide:trophy" />
                  <span>Leaderboard</span>
                </div>
              }
            >
              <div className="mt-6">
                <Card className="border border-divider">
                  <CardHeader className="flex justify-between items-center">
                    <h3 className="text-lg font-semibold">Prediction Champions</h3>
                    <Button
                      variant="flat"
                      color="primary"
                      size="sm"
                      endContent={<Icon icon="lucide:chevron-down" />}
                    >
                      This Month
                    </Button>
                  </CardHeader>
                  <CardBody>
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center justify-between p-3 rounded-lg bg-primary/10">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                            <span className="text-white font-bold">1</span>
                          </div>
                          <div>
                            <h4 className="font-medium">Chidi Okonkwo</h4>
                            <p className="text-xs text-default-500">85% accuracy • 24 predictions</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1">
                          <div className="naijacoin">₦</div>
                          <span>1,250</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between p-3 rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                            <span className="text-white font-bold">2</span>
                          </div>
                          <div>
                            <h4 className="font-medium">Amina Bello</h4>
                            <p className="text-xs text-default-500">80% accuracy • 20 predictions</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1">
                          <div className="naijacoin">₦</div>
                          <span>980</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between p-3 rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-warning flex items-center justify-center">
                            <span className="text-black font-bold">3</span>
                          </div>
                          <div>
                            <h4 className="font-medium">Tunde Bakare</h4>
                            <p className="text-xs text-default-500">78% accuracy • 18 predictions</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1">
                          <div className="naijacoin">₦</div>
                          <span>850</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between p-3 rounded-lg bg-default-50">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-default-200 flex items-center justify-center">
                            <span className="font-bold">24</span>
                          </div>
                          <div>
                            <h4 className="font-medium">You</h4>
                            <p className="text-xs text-default-500">65% accuracy • 8 predictions</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1">
                          <div className="naijacoin">₦</div>
                          <span>{user.stats.coins}</span>
                        </div>
                      </div>
                    </div>
                  </CardBody>
                </Card>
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
          
          <Card className="border border-divider">
            <CardHeader>
              <h3 className="text-lg font-semibold">Prediction Stats</h3>
            </CardHeader>
            <CardBody>
              <div className="flex flex-col gap-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-default-50 p-3 rounded-lg text-center">
                    <div className="text-2xl font-bold">5</div>
                    <div className="text-sm text-default-500">Total Predictions</div>
                  </div>
                  <div className="bg-default-50 p-3 rounded-lg text-center">
                    <div className="text-2xl font-bold">65%</div>
                    <div className="text-sm text-default-500">Accuracy</div>
                  </div>
                </div>
                
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Correct Predictions</span>
                    <span className="text-sm font-medium">3/5</span>
                  </div>
                  <div className="w-full bg-default-100 rounded-full h-2">
                    <div className="bg-success h-2 rounded-full" style={{ width: "60%" }}></div>
                  </div>
                </div>
                
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Total Coins Won</span>
                    <span className="text-sm font-medium">90</span>
                  </div>
                  <div className="w-full bg-default-100 rounded-full h-2">
                    <div className="bg-warning h-2 rounded-full" style={{ width: "45%" }}></div>
                  </div>
                </div>
                
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Total Coins Wagered</span>
                    <span className="text-sm font-medium">100</span>
                  </div>
                  <div className="w-full bg-default-100 rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full" style={{ width: "50%" }}></div>
                  </div>
                </div>
              </div>
            </CardBody>
          </Card>
          
          <Card className="border border-divider">
            <CardHeader>
              <h3 className="text-lg font-semibold">How It Works</h3>
            </CardHeader>
            <CardBody>
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white">
                    1
                  </div>
                  <div>
                    <h4 className="font-medium">Choose a Match</h4>
                    <p className="text-sm text-default-500">Select from upcoming fixtures</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white">
                    2
                  </div>
                  <div>
                    <h4 className="font-medium">Make Your Prediction</h4>
                    <p className="text-sm text-default-500">Home win, away win, or draw</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white">
                    3
                  </div>
                  <div>
                    <h4 className="font-medium">Wager NaijaCoins</h4>
                    <p className="text-sm text-default-500">Bet your virtual currency</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white">
                    4
                  </div>
                  <div>
                    <h4 className="font-medium">Win Rewards</h4>
                    <p className="text-sm text-default-500">Correct predictions earn coins & XP</p>
                  </div>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default FanPredictions;