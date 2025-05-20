import React from "react";

export type UserRole = "player" | "scout" | "academy" | "fan";

interface UserStats {
  goals?: number;
  assists?: number;
  matches?: number;
  rating?: number;
  position?: string;
  team?: string;
  level?: number;
  xp?: number;
  coins?: number;
}

interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  verified: boolean;
  isPro: boolean;
  stats: UserStats;
}

interface UserContextType {
  user: UserProfile | null;
  setUser: React.Dispatch<React.SetStateAction<UserProfile | null>>;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  switchRole: (role: UserRole) => void;
  addXp: (amount: number) => void;
  addCoins: (amount: number) => void;
}

const UserContext = React.createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = React.useState<UserProfile | null>(null);
  const isAuthenticated = !!user;

  // Mock login function
  const login = async (email: string, password: string) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock user data
    const mockUser: UserProfile = {
      id: "user123",
      name: "Alex Iwobi",
      email: email,
      role: "player",
      avatar: "https://img.heroui.chat/image/avatar?w=200&h=200&u=123",
      verified: true,
      isPro: false,
      stats: {
        goals: 12,
        assists: 8,
        matches: 24,
        rating: 7.8,
        position: "Midfielder",
        team: "Lagos FC",
        level: 7,
        xp: 2800,
        coins: 450
      }
    };
    
    setUser(mockUser);
  };

  const logout = () => {
    setUser(null);
  };

  const switchRole = (role: UserRole) => {
    if (user) {
      setUser({
        ...user,
        role
      });
    }
  };

  const addXp = (amount: number) => {
    if (user && user.stats) {
      const currentXp = user.stats.xp || 0;
      const newXp = currentXp + amount;
      
      // Calculate level (1000 XP per level)
      const newLevel = Math.floor(newXp / 1000) + 1;
      
      setUser({
        ...user,
        stats: {
          ...user.stats,
          xp: newXp,
          level: newLevel
        }
      });
    }
  };

  const addCoins = (amount: number) => {
    if (user && user.stats) {
      const currentCoins = user.stats.coins || 0;
      setUser({
        ...user,
        stats: {
          ...user.stats,
          coins: currentCoins + amount
        }
      });
    }
  };

  const value = {
    user,
    setUser,
    isAuthenticated,
    login,
    logout,
    switchRole,
    addXp,
    addCoins
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

export const useUser = (): UserContextType => {
  const context = React.useContext(UserContext);
  if (context === undefined) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
};