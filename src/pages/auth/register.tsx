import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Card, CardBody, CardFooter, Input, Button, Checkbox, Divider, Select, SelectItem } from "@heroui/react";
import { Icon } from "@iconify/react";
import { useAuth } from "../../context/AuthContext";

const Register: React.FC = () => {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [role, setRole] = React.useState<Set<string>>(new Set(["player"]));
  const [agreeTerms, setAgreeTerms] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);
  const { register: registerUser } = useAuth(); // Use the proper register function
  const navigate = useNavigate();
  
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      // Use the proper registration function with all required fields
      const response = await registerUser(name, email, password);
      
      if (response.success) {
        navigate("/onboarding");
      } else {
        console.error("Registration error:", response.message);
      }
    } catch (error) {
      console.error("Registration failed:", error);
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 pitch-bg">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="flex flex-col items-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ 
              type: "spring", 
              stiffness: 260, 
              damping: 20,
              delay: 0.2 
            }}
            className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mb-4"
          >
            <Icon icon="lucide:soccer" className="text-white text-3xl" />
          </motion.div>
          <h1 className="font-anton text-3xl tracking-wider text-center">NAIJASCOUT</h1>
          <p className="text-default-500 mt-2 text-center">Join the football revolution in Nigeria</p>
        </div>
        
        <Card className="border border-divider">
          <CardBody className="p-6">
            <form onSubmit={handleRegister} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <h2 className="text-xl font-semibold">Create Account</h2>
                <p className="text-default-500 text-sm">Sign up to get started</p>
              </div>
              
              <Input
                label="Full Name"
                placeholder="Enter your full name"
                value={name}
                onValueChange={setName}
                startContent={<Icon icon="lucide:user" className="text-default-400" />}
                isRequired
              />
              
              <Input
                label="Email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onValueChange={setEmail}
                startContent={<Icon icon="lucide:mail" className="text-default-400" />}
                isRequired
              />
              
              <Input
                label="Password"
                type="password"
                placeholder="Create a password"
                value={password}
                onValueChange={setPassword}
                startContent={<Icon icon="lucide:lock" className="text-default-400" />}
                isRequired
              />
              
              <Select
                label="I am a"
                placeholder="Select your role"
                selectedKeys={role}
                onSelectionChange={setRole as any}
                startContent={<Icon icon="lucide:users" className="text-default-400" />}
                isRequired
              >
                {/* Using proper HeroUI Select pattern */}
                <SelectItem key="player">Player</SelectItem>
                <SelectItem key="scout">Scout/Agent</SelectItem>
                <SelectItem key="academy">Academy Admin</SelectItem>
                <SelectItem key="fan">Football Fan</SelectItem>
              </Select>
              
              <Checkbox 
                isSelected={agreeTerms}
                onValueChange={setAgreeTerms}
                isRequired
              >
                <span className="text-sm">
                  I agree to the{" "}
                  <Link to="/terms" className="text-primary hover:underline">
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link to="/privacy" className="text-primary hover:underline">
                    Privacy Policy
                  </Link>
                </span>
              </Checkbox>
              
              <Button 
                type="submit" 
                color="primary" 
                className="w-full mt-2"
                isDisabled={!agreeTerms}
                isLoading={isLoading}
              >
                Create Account
              </Button>
              
              <div className="flex items-center my-4">
                <Divider className="flex-grow" />
                <span className="mx-4 text-xs text-default-500">OR</span>
                <Divider className="flex-grow" />
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <Button 
                  variant="flat" 
                  startContent={<Icon icon="logos:google-icon" />}
                  className="w-full"
                >
                  Google
                </Button>
                <Button 
                  variant="flat" 
                  startContent={<Icon icon="logos:facebook" />}
                  className="w-full"
                >
                  Facebook
                </Button>
              </div>
            </form>
          </CardBody>
          
          <CardFooter className="justify-center p-6 pt-0">
            <p className="text-default-500 text-sm">
              Already have an account?{" "}
              <Link to="/login" className="text-primary font-medium hover:underline">
                Log in
              </Link>
            </p>
          </CardFooter>
        </Card>
        
        <div className="mt-8 text-center">
          <p className="text-xs text-default-500">
            &copy; {new Date().getFullYear()} NaijaScout. All rights reserved.
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Register;