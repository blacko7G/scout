import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Card, CardBody, CardFooter, Input, Button, Checkbox, Divider } from "@heroui/react";
import { Icon } from "@iconify/react";
import { useAuth } from "../../context/AuthContext";

const Login: React.FC = () => {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [rememberMe, setRememberMe] = React.useState(true);
  const [isLoading, setIsLoading] = React.useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const response = await login(email, password);
      if (response.success) {
        navigate("/onboarding");
      } else {
        console.error("Login error:", response.message);
      }
    } catch (error) {
      console.error("Login failed:", error);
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
          <p className="text-default-500 mt-2 text-center">Discover football talent across Nigeria</p>
        </div>
        
        <Card className="border border-divider">
          <CardBody className="p-6">
            <form onSubmit={handleLogin} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <h2 className="text-xl font-semibold">Login</h2>
                <p className="text-default-500 text-sm">Welcome back to NaijaScout</p>
              </div>
              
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
                placeholder="Enter your password"
                value={password}
                onValueChange={setPassword}
                startContent={<Icon icon="lucide:lock" className="text-default-400" />}
                isRequired
              />
              
              <div className="flex items-center justify-between">
                <Checkbox 
                  isSelected={rememberMe}
                  onValueChange={setRememberMe}
                >
                  Remember me
                </Checkbox>
                <Link to="/forgot-password" className="text-sm text-primary hover:underline">
                  Forgot password?
                </Link>
              </div>
              
              <Button 
                type="submit" 
                color="primary" 
                className="w-full mt-2"
                isLoading={isLoading}
              >
                Login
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
              Don't have an account?{" "}
              <Link to="/register" className="text-primary font-medium hover:underline">
                Sign up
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

export default Login;