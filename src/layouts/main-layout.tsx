import React from "react";
import { useHistory, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Navbar, NavbarContent, NavbarItem, Button, Avatar, Badge, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, Tooltip } from "@heroui/react";
import { Icon } from "@iconify/react";
import { useUser, UserRole } from "../context/user-context";
import BottomNavigation from "../components/navigation/bottom-navigation";

interface MainLayoutProps {
  children: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  const { user, logout, switchRole } = useUser();
  const history = useHistory();
  const location = useLocation();
  
  const handleRoleSwitch = (role: UserRole) => {
    switchRole(role);
    history.push(`/${role}`);
  };
  
  const handleLogout = () => {
    logout();
    history.push("/login");
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar 
        maxWidth="xl" 
        className="border-b border-divider bg-background/70 backdrop-blur-md"
        isBordered
      >
        <NavbarContent justify="start">
          <NavbarItem>
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
                <Icon icon="lucide:soccer" className="text-white" />
              </div>
              <span className="font-anton text-xl tracking-wider">NAIJASCOUT</span>
            </div>
          </NavbarItem>
        </NavbarContent>
        
        <NavbarContent justify="end">
          {user && (
            <>
              <NavbarItem>
                <Tooltip content="NaijaCoins">
                  <div className="flex items-center gap-1 bg-warning/10 px-3 py-1 rounded-full">
                    <div className="naijacoin">₦</div>
                    <span className="font-semibold">{user.stats.coins}</span>
                  </div>
                </Tooltip>
              </NavbarItem>
              
              <NavbarItem>
                <Tooltip content={`Level ${user.stats.level} • ${user.stats.xp} XP`}>
                  <div className="flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold">
                      {user.stats.level}
                    </div>
                    <div className="w-20 h-2 bg-default-100 rounded-full overflow-hidden">
                      <div 
                        className="xp-progress-bar" 
                        style={{ width: `${(user.stats.xp || 0) % 1000 / 10}%` }}
                      ></div>
                    </div>
                  </div>
                </Tooltip>
              </NavbarItem>
              
              <NavbarItem>
                <Dropdown placement="bottom-end">
                  <DropdownTrigger>
                    <div className="cursor-pointer">
                      {user.verified ? (
                        <Badge
                          content={
                            <div className="flex h-3 w-3 items-center justify-center">
                              <Icon icon="lucide:check" className="text-white text-xs" />
                            </div>
                          }
                          color="primary"
                          placement="bottom-right"
                          shape="circle"
                        >
                          <Avatar
                            isBordered
                            color="primary"
                            src={user.avatar}
                            name={user.name}
                            className="transition-transform"
                            size="sm"
                          />
                        </Badge>
                      ) : (
                        <Avatar
                          src={user.avatar}
                          name={user.name}
                          className="transition-transform"
                          size="sm"
                        />
                      )}
                    </div>
                  </DropdownTrigger>
                  <DropdownMenu aria-label="User Actions">
                    <DropdownItem key="profile" className="h-14 gap-2">
                      <p className="font-semibold">{user.name}</p>
                      <p className="text-default-500 text-xs">{user.email}</p>
                    </DropdownItem>
                    <DropdownItem key="switch_player" startContent={<Icon icon="lucide:user" />} onPress={() => handleRoleSwitch("player")}>
                      Switch to Player
                    </DropdownItem>
                    <DropdownItem key="switch_scout" startContent={<Icon icon="lucide:binoculars" />} onPress={() => handleRoleSwitch("scout")}>
                      Switch to Scout
                    </DropdownItem>
                    <DropdownItem key="switch_fan" startContent={<Icon icon="lucide:heart" />} onPress={() => handleRoleSwitch("fan")}>
                      Switch to Fan
                    </DropdownItem>
                    <DropdownItem key="settings" startContent={<Icon icon="lucide:settings" />}>
                      Settings
                    </DropdownItem>
                    <DropdownItem key="help" startContent={<Icon icon="lucide:help-circle" />}>
                      Help & Feedback
                    </DropdownItem>
                    <DropdownItem key="logout" startContent={<Icon icon="lucide:log-out" />} color="danger" onPress={handleLogout}>
                      Log Out
                    </DropdownItem>
                  </DropdownMenu>
                </Dropdown>
              </NavbarItem>
            </>
          )}
        </NavbarContent>
      </Navbar>
      
      <main className="flex-grow">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.3 }}
          className="container mx-auto px-4 py-6 pb-24 md:pb-6"
        >
          {children}
        </motion.div>
      </main>
      
      <BottomNavigation currentPath={location.pathname} />
    </div>
  );
};

export default MainLayout;