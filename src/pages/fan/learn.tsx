import React from "react";
import { motion } from "framer-motion";
import { Card, CardBody, CardHeader, Button, Tabs, Tab } from "@heroui/react";
import { Icon } from "@iconify/react";
import { useUser } from "../../context/user-context";

// Components
import TriviaCard from "../../components/fan/trivia-card";

const FanLearn: React.FC = () => {
  const { user, addXp, addCoins } = useUser();
  const [activeTab, setActiveTab] = React.useState("tactics");
  
  // Mock data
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
  
  const formations = [
    {
      id: "f1",
      name: "4-3-3",
      description: "A balanced formation with four defenders, three midfielders, and three forwards.",
      image: "https://img.heroui.chat/image/sports?w=600&h=400&u=501",
      pros: ["Balanced attack and defense", "Width in attack", "Strong midfield presence"],
      cons: ["Can be vulnerable to counter-attacks", "Requires disciplined wingers"]
    },
    {
      id: "f2",
      name: "4-4-2",
      description: "A traditional formation with four defenders, four midfielders, and two strikers.",
      image: "https://img.heroui.chat/image/sports?w=600&h=400&u=502",
      pros: ["Simple to understand", "Good defensive coverage", "Partnership up front"],
      cons: ["Can be outnumbered in midfield", "Less flexibility"]
    },
    {
      id: "f3",
      name: "3-5-2",
      description: "A formation with three defenders, five midfielders, and two strikers.",
      image: "https://img.heroui.chat/image/sports?w=600&h=400&u=503",
      pros: ["Strong in midfield", "Wing-backs provide width", "Two strikers up front"],
      cons: ["Vulnerable to wide attacks", "Requires specialized wing-backs"]
    }
  ];
  
  const glossaryItems = [
    {
      term: "False Nine",
      definition: "A center forward who drops deep into midfield, creating space for wingers to attack."
    },
    {
      term: "Gegenpressing",
      definition: "A tactic where teams immediately press after losing possession to win the ball back quickly."
    },
    {
      term: "Tiki-Taka",
      definition: "A style of play involving short passing and movement to maintain possession."
    },
    {
      term: "Sweeper Keeper",
      definition: "A goalkeeper who acts as an additional outfield player, often coming out of the penalty area."
    },
    {
      term: "Regista",
      definition: "A deep-lying playmaker who dictates play from a position in front of the defense."
    },
    {
      term: "Double Pivot",
      definition: "Two defensive midfielders who work together to shield the defense and distribute the ball."
    },
    {
      term: "Trequartista",
      definition: "An attacking midfielder who operates in the 'hole' behind the strikers."
    },
    {
      term: "Inverted Winger",
      definition: "A winger who plays on the opposite side to their stronger foot, cutting inside to shoot."
    }
  ];
  
  // Event handlers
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
            <h1 className="text-2xl font-bold">Football Learning Hub</h1>
            <p className="text-default-500">Enhance your football knowledge and understanding</p>
          </div>
          <Button
            color="primary"
            startContent={<Icon icon="lucide:book-open" />}
          >
            Learning Library
          </Button>
        </div>
      </motion.div>
      
      <TriviaCard 
        question={triviaQuestion}
        onAnswer={handleTriviaAnswer}
      />
      
      <div className="grid grid-cols-1 gap-6">
        <Tabs 
          aria-label="Learning Tabs" 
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
            key="tactics"
            title={
              <div className="flex items-center gap-2">
                <Icon icon="lucide:layout" />
                <span>Tactics Lab</span>
              </div>
            }
          >
            <div className="mt-6">
              <Card className="border border-divider mb-6">
                <CardHeader>
                  <h3 className="text-lg font-semibold">Football Formations</h3>
                </CardHeader>
                <CardBody>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {formations.map((formation) => (
                      <Card key={formation.id} className="border border-divider">
                        <CardBody className="p-4">
                          <div className="flex flex-col gap-3">
                            <h4 className="text-lg font-semibold">{formation.name}</h4>
                            <img 
                              src={formation.image} 
                              alt={formation.name} 
                              className="w-full aspect-video object-cover rounded-lg"
                            />
                            <p className="text-sm">{formation.description}</p>
                            
                            <div>
                              <h5 className="text-sm font-medium text-success">Pros:</h5>
                              <ul className="list-disc list-inside text-sm pl-2">
                                {formation.pros.map((pro, index) => (
                                  <li key={index}>{pro}</li>
                                ))}
                              </ul>
                            </div>
                            
                            <div>
                              <h5 className="text-sm font-medium text-danger">Cons:</h5>
                              <ul className="list-disc list-inside text-sm pl-2">
                                {formation.cons.map((con, index) => (
                                  <li key={index}>{con}</li>
                                ))}
                              </ul>
                            </div>
                            
                            <Button 
                              color="primary" 
                              variant="flat"
                              className="w-full mt-2"
                              endContent={<Icon icon="lucide:chevron-right" />}
                            >
                              Learn More
                            </Button>
                          </div>
                        </CardBody>
                      </Card>
                    ))}
                  </div>
                </CardBody>
              </Card>
              
              <Card className="border border-divider">
                <CardHeader className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold">Tactical Concepts</h3>
                  <Button
                    variant="flat"
                    color="primary"
                    size="sm"
                    endContent={<Icon icon="lucide:chevron-right" />}
                  >
                    View All
                  </Button>
                </CardHeader>
                <CardBody>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="border border-divider rounded-lg p-4">
                      <h4 className="font-semibold mb-2">Pressing Strategies</h4>
                      <p className="text-sm text-default-500 mb-3">
                        Learn about different pressing strategies, including high press, mid-block, and low block.
                      </p>
                      <Button 
                        variant="flat" 
                        color="primary"
                        size="sm"
                        endContent={<Icon icon="lucide:chevron-right" />}
                      >
                        Read More
                      </Button>
                    </div>
                    
                    <div className="border border-divider rounded-lg p-4">
                      <h4 className="font-semibold mb-2">Build-Up Play</h4>
                      <p className="text-sm text-default-500 mb-3">
                        Understand how teams progress the ball from defense to attack through structured build-up play.
                      </p>
                      <Button 
                        variant="flat" 
                        color="primary"
                        size="sm"
                        endContent={<Icon icon="lucide:chevron-right" />}
                      >
                        Read More
                      </Button>
                    </div>
                    
                    <div className="border border-divider rounded-lg p-4">
                      <h4 className="font-semibold mb-2">Defensive Shapes</h4>
                      <p className="text-sm text-default-500 mb-3">
                        Explore different defensive formations and how teams organize to prevent goals.
                      </p>
                      <Button 
                        variant="flat" 
                        color="primary"
                        size="sm"
                        endContent={<Icon icon="lucide:chevron-right" />}
                      >
                        Read More
                      </Button>
                    </div>
                    
                    <div className="border border-divider rounded-lg p-4">
                      <h4 className="font-semibold mb-2">Set Pieces</h4>
                      <p className="text-sm text-default-500 mb-3">
                        Learn about corner kicks, free kicks, and throw-ins as strategic opportunities.
                      </p>
                      <Button 
                        variant="flat" 
                        color="primary"
                        size="sm"
                        endContent={<Icon icon="lucide:chevron-right" />}
                      >
                        Read More
                      </Button>
                    </div>
                  </div>
                </CardBody>
              </Card>
            </div>
          </Tab>
          
          <Tab
            key="glossary"
            title={
              <div className="flex items-center gap-2">
                <Icon icon="lucide:book" />
                <span>Football Glossary</span>
              </div>
            }
          >
            <div className="mt-6">
              <Card className="border border-divider">
                <CardHeader className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold">Football Terminology</h3>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="flat"
                      color="primary"
                      size="sm"
                      startContent={<Icon icon="lucide:search" />}
                    >
                      Search
                    </Button>
                  </div>
                </CardHeader>
                <CardBody>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {glossaryItems.map((item, index) => (
                      <div key={index} className="p-3 rounded-lg bg-default-50">
                        <h4 className="font-medium">{item.term}</h4>
                        <p className="text-default-500 text-sm mt-1">{item.definition}</p>
                      </div>
                    ))}
                  </div>
                </CardBody>
              </Card>
            </div>
          </Tab>
          
          <Tab
            key="masterclass"
            title={
              <div className="flex items-center gap-2">
                <Icon icon="lucide:video" />
                <span>Masterclasses</span>
              </div>
            }
          >
            <div className="mt-6">
              <Card className="border border-divider">
                <CardHeader>
                  <h3 className="text-lg font-semibold">Coaching Masterclasses</h3>
                </CardHeader>
                <CardBody>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="border border-divider">
                      <div className="relative">
                        <img 
                          src="https://img.heroui.chat/image/sports?w=600&h=400&u=601" 
                          alt="Finishing Masterclass" 
                          className="w-full aspect-video object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-center justify-center">
                          <motion.div
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            className="w-12 h-12 rounded-full bg-primary/80 flex items-center justify-center cursor-pointer"
                          >
                            <Icon icon="lucide:play" className="text-white text-xl" />
                          </motion.div>
                        </div>
                        <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                          15:24
                        </div>
                      </div>
                      <CardBody className="p-4">
                        <h4 className="font-semibold">Finishing Masterclass</h4>
                        <p className="text-sm text-default-500 mt-1">
                          Learn advanced finishing techniques from professional coaches.
                        </p>
                        <div className="flex items-center gap-2 mt-3">
                          <Avatar src="https://img.heroui.chat/image/avatar?w=200&h=200&u=301" size="sm" />
                          <span className="text-sm">Coach Emmanuel</span>
                        </div>
                      </CardBody>
                    </Card>
                    
                    <Card className="border border-divider">
                      <div className="relative">
                        <img 
                          src="https://img.heroui.chat/image/sports?w=600&h=400&u=602" 
                          alt="Defensive Positioning" 
                          className="w-full aspect-video object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-center justify-center">
                          <motion.div
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            className="w-12 h-12 rounded-full bg-primary/80 flex items-center justify-center cursor-pointer"
                          >
                            <Icon icon="lucide:play" className="text-white text-xl" />
                          </motion.div>
                        </div>
                        <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                          12:38
                        </div>
                      </div>
                      <CardBody className="p-4">
                        <h4 className="font-semibold">Defensive Positioning</h4>
                        <p className="text-sm text-default-500 mt-1">
                          Master the art of defensive positioning and organization.
                        </p>
                        <div className="flex items-center gap-2 mt-3">
                          <Avatar src="https://img.heroui.chat/image/avatar?w=200&h=200&u=302" size="sm" />
                          <span className="text-sm">Coach Ibrahim</span>
                        </div>
                      </CardBody>
                    </Card>
                    
                    <Card className="border border-divider">
                      <div className="relative">
                        <img 
                          src="https://img.heroui.chat/image/sports?w=600&h=400&u=603" 
                          alt="Midfield Control" 
                          className="w-full aspect-video object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-center justify-center">
                          <motion.div
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            className="w-12 h-12 rounded-full bg-primary/80 flex items-center justify-center cursor-pointer"
                          >
                            <Icon icon="lucide:play" className="text-white text-xl" />
                          </motion.div>
                        </div>
                        <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                          18:05
                        </div>
                      </div>
                      <CardBody className="p-4">
                        <h4 className="font-semibold">Midfield Control</h4>
                        <p className="text-sm text-default-500 mt-1">
                          Learn how to dominate the midfield and control the game's tempo.
                        </p>
                        <div className="flex items-center gap-2 mt-3">
                          <Avatar src="https://img.heroui.chat/image/avatar?w=200&h=200&u=303" size="sm" />
                          <span className="text-sm">Coach Chioma</span>
                        </div>
                      </CardBody>
                    </Card>
                    
                    <Card className="border border-divider">
                      <div className="relative">
                        <img 
                          src="https://img.heroui.chat/image/sports?w=600&h=400&u=604" 
                          alt="Goalkeeping Basics" 
                          className="w-full aspect-video object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-center justify-center">
                          <motion.div
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            className="w-12 h-12 rounded-full bg-primary/80 flex items-center justify-center cursor-pointer"
                          >
                            <Icon icon="lucide:play" className="text-white text-xl" />
                          </motion.div>
                        </div>
                        <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                          14:52
                        </div>
                      </div>
                      <CardBody className="p-4">
                        <h4 className="font-semibold">Goalkeeping Basics</h4>
                        <p className="text-sm text-default-500 mt-1">
                          Essential techniques for aspiring goalkeepers.
                        </p>
                        <div className="flex items-center gap-2 mt-3">
                          <Avatar src="https://img.heroui.chat/image/avatar?w=200&h=200&u=304" size="sm" />
                          <span className="text-sm">Coach Tunde</span>
                        </div>
                      </CardBody>
                    </Card>
                  </div>
                </CardBody>
              </Card>
            </div>
          </Tab>
        </Tabs>
      </div>
    </div>
  );
};

export default FanLearn;