import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import { useUser } from "../../context/user-context";

interface BottomNavigationProps {
  currentPath: string;
}

const BottomNavigation: React.FC<BottomNavigationProps> = ({ currentPath }) => {
  const { user } = useUser();
  
  if (!user) return null;
  
  const role = user.role;
  
  const navItems = [
    {
      path: `/${role}`,
      icon: "lucide:home",
      label: "Home",
    },
    {
      path: `/${role}/discover`,
      icon: "lucide:search",
      label: "Discover",
    },
    {
      path: `/${role}/predict`,
      icon: "lucide:trophy",
      label: "Predict",
    },
    {
      path: `/${role}/learn`,
      icon: "lucide:book-open",
      label: "Learn",
    },
    {
      path: `/${role}/profile`,
      icon: "lucide:user",
      label: "Profile",
    },
  ];

  // Customize navigation items based on user role
  if (role === "player") {
    navItems[1] = {
      path: `/${role}/videos`,
      icon: "lucide:video",
      label: "Videos"
    };
    navItems[2] = {
      path: `/${role}/trials`,
      icon: "lucide:clipboard-check",
      label: "Trials"
    };
    navItems[3] = {
      path: `/${role}/analytics`,
      icon: "lucide:bar-chart-2",
      label: "Analytics"
    };
  } else if (role === "scout") {
    navItems[1] = {
      path: `/${role}/discover`,
      icon: "lucide:search",
      label: "Discover"
    };
    navItems[2] = {
      path: `/${role}/watchlist`,
      icon: "lucide:bookmark",
      label: "Watchlist"
    };
    navItems[3] = {
      path: `/${role}/trials`,
      icon: "lucide:clipboard-check",
      label: "Trials"
    };
  } else if (role === "academy") {
    navItems[1] = {
      path: `/${role}/trials`,
      icon: "lucide:clipboard-check",
      label: "Trials"
    };
    navItems[2] = {
      path: `/${role}/roster`,
      icon: "lucide:users",
      label: "Roster"
    };
    navItems[3] = {
      path: `/${role}/coaches`,
      icon: "lucide:award",
      label: "Coaches"
    };
  } else if (role === "fan") {
    navItems[1] = {
      path: `/${role}/predictions`,
      icon: "lucide:trophy",
      label: "Predict"
    };
    navItems[2] = {
      path: `/${role}/learn`,
      icon: "lucide:book-open",
      label: "Learn"
    };
    navItems[3] = {
      path: `/${role}/clubs`,
      icon: "lucide:users",
      label: "Clubs"
    };
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 md:hidden">
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="flex justify-around items-center h-16 bg-background/70 backdrop-blur-md border-t border-divider"
      >
        {navItems.map((item) => {
          const isActive = currentPath === item.path;
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className="relative flex flex-col items-center justify-center w-full h-full"
            >
              <div className={`flex flex-col items-center justify-center ${isActive ? "text-primary" : "text-default-500"}`}>
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute top-0 w-12 h-1 bg-primary rounded-b-md"
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}
                <Icon icon={item.icon} className="text-xl" />
                <span className="text-xs mt-1">{item.label}</span>
              </div>
            </Link>
          );
        })}
      </motion.div>
    </div>
  );
};

export default BottomNavigation;