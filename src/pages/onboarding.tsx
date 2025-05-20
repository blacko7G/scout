import React from "react";
import { useHistory } from "react-router-dom";
import { motion } from "framer-motion";
import { Card, CardBody, CardFooter, Button, Progress } from "@heroui/react";
import { Icon } from "@iconify/react";
import { useUser } from "../context/user-context";

const Onboarding: React.FC = () => {
  const [step, setStep] = React.useState(0);
  const { user } = useUser();
  const history = useHistory();
  
  const totalSteps = 4;
  const progress = ((step + 1) / totalSteps) * 100;
  
  const handleNext = () => {
    if (step < totalSteps - 1) {
      setStep(step + 1);
    } else {
      // Redirect based on user role
      if (user && user.role) {
        history.push(`/${user.role}`);
      } else {
        history.push("/player"); // Default to player
      }
    }
  };
  
  const handleBack = () => {
    if (step > 0) {
      setStep(step - 1);
    }
  };
  
  const steps = [
    {
      title: "Welcome to NaijaScout",
      description: "The ultimate platform for football talent discovery in Nigeria.",
      icon: "lucide:soccer",
      content: (
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="w-24 h-24 rounded-full bg-primary flex items-center justify-center mb-6"
          >
            <Icon icon="lucide:soccer" className="text-white text-5xl" />
          </motion.div>
          <h2 className="text-2xl font-semibold mb-4">Welcome to NaijaScout</h2>
          <p className="text-default-500 mb-6">
            We're excited to have you join our community of players, scouts, academies, and fans.
            Let's set up your profile to get the most out of your experience.
          </p>
          <div className="flex flex-col gap-4 w-full">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-primary/10">
              <Icon icon="lucide:shield" className="text-primary text-xl" />
              <div>
                <h3 className="font-medium">Safe & Secure</h3>
                <p className="text-sm text-default-500">Your data is protected and private</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-primary/10">
              <Icon icon="lucide:users" className="text-primary text-xl" />
              <div>
                <h3 className="font-medium">Connect with Professionals</h3>
                <p className="text-sm text-default-500">Network with scouts and academies</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-primary/10">
              <Icon icon="lucide:trending-up" className="text-primary text-xl" />
              <div>
                <h3 className="font-medium">Track Your Progress</h3>
                <p className="text-sm text-default-500">Monitor your development over time</p>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Complete Your Profile",
      description: "Add your details to stand out.",
      icon: "lucide:user",
      content: (
        <div className="flex flex-col">
          <h2 className="text-2xl font-semibold mb-4">Complete Your Profile</h2>
          <p className="text-default-500 mb-6">
            A complete profile increases your visibility and helps you connect with the right opportunities.
          </p>
          
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between p-3 rounded-lg border border-divider">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <Icon icon="lucide:image" className="text-primary" />
                </div>
                <div>
                  <h3 className="font-medium">Profile Picture</h3>
                  <p className="text-sm text-default-500">Upload a clear photo of yourself</p>
                </div>
              </div>
              <Button size="sm" color="primary" variant="flat">Upload</Button>
            </div>
            
            <div className="flex items-center justify-between p-3 rounded-lg border border-divider">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <Icon icon="lucide:info" className="text-primary" />
                </div>
                <div>
                  <h3 className="font-medium">Basic Information</h3>
                  <p className="text-sm text-default-500">Age, location, position, etc.</p>
                </div>
              </div>
              <Button size="sm" color="primary" variant="flat">Add</Button>
            </div>
            
            <div className="flex items-center justify-between p-3 rounded-lg border border-divider">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <Icon icon="lucide:video" className="text-primary" />
                </div>
                <div>
                  <h3 className="font-medium">Highlight Videos</h3>
                  <p className="text-sm text-default-500">Show off your skills</p>
                </div>
              </div>
              <Button size="sm" color="primary" variant="flat">Upload</Button>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Earn NaijaCoins",
      description: "Learn how to earn and use virtual currency.",
      icon: "lucide:coins",
      content: (
        <div className="flex flex-col">
          <h2 className="text-2xl font-semibold mb-4">Earn NaijaCoins</h2>
          <p className="text-default-500 mb-6">
            NaijaCoins are our in-app currency that can be used for premium features, predictions, and more.
          </p>
          
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-warning/10">
              <div className="w-10 h-10 rounded-full bg-warning flex items-center justify-center">
                <span className="font-bold text-black">₦</span>
              </div>
              <div>
                <h3 className="font-medium">Daily Login</h3>
                <p className="text-sm text-default-500">+10 coins every day you log in</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3 p-3 rounded-lg bg-warning/10">
              <div className="w-10 h-10 rounded-full bg-warning flex items-center justify-center">
                <span className="font-bold text-black">₦</span>
              </div>
              <div>
                <h3 className="font-medium">Complete Challenges</h3>
                <p className="text-sm text-default-500">Earn coins by completing tasks</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3 p-3 rounded-lg bg-warning/10">
              <div className="w-10 h-10 rounded-full bg-warning flex items-center justify-center">
                <span className="font-bold text-black">₦</span>
              </div>
              <div>
                <h3 className="font-medium">Win Predictions</h3>
                <p className="text-sm text-default-500">Predict match outcomes correctly</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3 p-3 rounded-lg bg-warning/10">
              <div className="w-10 h-10 rounded-full bg-warning flex items-center justify-center">
                <span className="font-bold text-black">₦</span>
              </div>
              <div>
                <h3 className="font-medium">Share Content</h3>
                <p className="text-sm text-default-500">Earn when your content gets engagement</p>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "You're All Set!",
      description: "Ready to explore NaijaScout.",
      icon: "lucide:check-circle",
      content: (
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="w-24 h-24 rounded-full bg-success flex items-center justify-center mb-6"
          >
            <Icon icon="lucide:check" className="text-white text-5xl" />
          </motion.div>
          <h2 className="text-2xl font-semibold mb-4">You're All Set!</h2>
          <p className="text-default-500 mb-6">
            Your NaijaScout account is ready to go. Start exploring all the features and opportunities available to you.
          </p>
          <div className="flex flex-col gap-4 w-full">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-success/10">
              <Icon icon="lucide:gift" className="text-success text-xl" />
              <div className="text-left">
                <h3 className="font-medium">Welcome Bonus</h3>
                <p className="text-sm text-default-500">You've received 100 NaijaCoins!</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-primary/10">
              <Icon icon="lucide:compass" className="text-primary text-xl" />
              <div className="text-left">
                <h3 className="font-medium">Explore Now</h3>
                <p className="text-sm text-default-500">Discover players, trials, and more</p>
              </div>
            </div>
          </div>
        </div>
      )
    }
  ];
  
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 pitch-bg">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <Card className="border border-divider">
          <CardBody className="p-6">
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold">{steps[step].title}</h3>
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/20">
                    <Icon icon={steps[step].icon} className="text-primary" />
                  </div>
                </div>
                <p className="text-default-500 text-sm">{steps[step].description}</p>
                <Progress value={progress} color="primary" className="mt-2" />
              </div>
              
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                {steps[step].content}
              </motion.div>
            </div>
          </CardBody>
          
          <CardFooter className="border-t border-divider pt-4">
            <div className="flex justify-between w-full">
              <Button
                variant="flat"
                onPress={handleBack}
                isDisabled={step === 0}
                startContent={<Icon icon="lucide:arrow-left" />}
              >
                Back
              </Button>
              <Button
                color="primary"
                onPress={handleNext}
                endContent={step < totalSteps - 1 ? <Icon icon="lucide:arrow-right" /> : <Icon icon="lucide:check" />}
              >
                {step < totalSteps - 1 ? "Next" : "Get Started"}
              </Button>
            </div>
          </CardFooter>
        </Card>
      </motion.div>
    </div>
  );
};

export default Onboarding;