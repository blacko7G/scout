import React from "react";
import { motion } from "framer-motion";
import { Card, CardBody, CardHeader, Button, Tabs, Tab } from "@heroui/react";
import { Icon } from "@iconify/react";
import { useUser } from "../../context/user-context";
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell
} from "recharts";

// Components
import PerformanceChart from "../../components/player/performance-chart";

const PlayerAnalytics: React.FC = () => {
  const { user } = useUser();
  const [activeTab, setActiveTab] = React.useState("performance");
  
  // Mock data
  const performanceData = [
    { month: "Jan", rating: 6.5, goals: 1, assists: 0, minutes: 180 },
    { month: "Feb", rating: 7.2, goals: 2, assists: 1, minutes: 270 },
    { month: "Mar", rating: 6.8, goals: 1, assists: 2, minutes: 360 },
    { month: "Apr", rating: 7.5, goals: 3, assists: 1, minutes: 270 },
    { month: "May", rating: 8.1, goals: 2, assists: 3, minutes: 360 },
    { month: "Jun", rating: 7.9, goals: 2, assists: 2, minutes: 270 },
    { month: "Jul", rating: 8.3, goals: 4, assists: 1, minutes: 360 },
  ];
  
  const heatmapData = [
    { zone: "Defensive Third", actions: 24, success: 85 },
    { zone: "Middle Third", actions: 56, success: 78 },
    { zone: "Final Third", actions: 32, success: 65 },
    { zone: "Penalty Area", actions: 18, success: 72 },
  ];
  
  const passTypeData = [
    { name: "Short Pass", value: 65 },
    { name: "Long Pass", value: 15 },
    { name: "Through Ball", value: 10 },
    { name: "Cross", value: 10 },
  ];
  
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];
  
  const viewerData = [
    { month: "Jan", scouts: 2, fans: 120, total: 122 },
    { month: "Feb", scouts: 3, fans: 180, total: 183 },
    { month: "Mar", scouts: 5, fans: 250, total: 255 },
    { month: "Apr", scouts: 4, fans: 310, total: 314 },
    { month: "May", scouts: 8, fans: 420, total: 428 },
    { month: "Jun", scouts: 12, fans: 380, total: 392 },
    { month: "Jul", scouts: 15, fans: 450, total: 465 },
  ];
  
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
            <h1 className="text-2xl font-bold">Performance Analytics</h1>
            <p className="text-default-500">Track and analyze your football performance</p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="flat"
              color="primary"
              startContent={<Icon icon="lucide:download" />}
            >
              Export Data
            </Button>
            <Button
              color="primary"
              startContent={<Icon icon="lucide:plus" />}
            >
              Add Match Data
            </Button>
          </div>
        </div>
      </motion.div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border border-divider">
          <CardBody className="flex flex-col items-center justify-center py-6">
            <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mb-2">
              <span className="font-bold text-white text-2xl">{user.stats.rating}</span>
            </div>
            <h3 className="font-semibold">Overall Rating</h3>
            <div className="flex items-center gap-1 text-success mt-1">
              <Icon icon="lucide:trending-up" />
              <span className="text-sm">+0.3 this month</span>
            </div>
          </CardBody>
        </Card>
        
        <Card className="border border-divider">
          <CardBody className="flex flex-col items-center justify-center py-6">
            <div className="w-16 h-16 rounded-full bg-success flex items-center justify-center mb-2">
              <span className="font-bold text-white text-2xl">{user.stats.goals}</span>
            </div>
            <h3 className="font-semibold">Goals Scored</h3>
            <div className="flex items-center gap-1 text-success mt-1">
              <Icon icon="lucide:trending-up" />
              <span className="text-sm">+4 this month</span>
            </div>
          </CardBody>
        </Card>
        
        <Card className="border border-divider">
          <CardBody className="flex flex-col items-center justify-center py-6">
            <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-2">
              <span className="font-bold text-white text-2xl">{user.stats.assists}</span>
            </div>
            <h3 className="font-semibold">Assists</h3>
            <div className="flex items-center gap-1 text-success mt-1">
              <Icon icon="lucide:trending-up" />
              <span className="text-sm">+1 this month</span>
            </div>
          </CardBody>
        </Card>
        
        <Card className="border border-divider">
          <CardBody className="flex flex-col items-center justify-center py-6">
            <div className="w-16 h-16 rounded-full bg-warning flex items-center justify-center mb-2">
              <span className="font-bold text-black text-2xl">{user.stats.matches}</span>
            </div>
            <h3 className="font-semibold">Matches Played</h3>
            <div className="flex items-center gap-1 text-success mt-1">
              <Icon icon="lucide:trending-up" />
              <span className="text-sm">+3 this month</span>
            </div>
          </CardBody>
        </Card>
      </div>
      
      <Tabs 
        aria-label="Analytics Tabs" 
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
          key="performance"
          title={
            <div className="flex items-center gap-2">
              <Icon icon="lucide:bar-chart-2" />
              <span>Performance</span>
            </div>
          }
        >
          <div className="mt-6 grid grid-cols-1 gap-6">
            <PerformanceChart />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border border-divider">
                <CardHeader>
                  <h3 className="text-lg font-semibold">Field Heatmap</h3>
                </CardHeader>
                <CardBody>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={heatmapData}
                        margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--heroui-default-200)" />
                        <XAxis dataKey="zone" stroke="var(--heroui-foreground-500)" />
                        <YAxis stroke="var(--heroui-foreground-500)" />
                        <Tooltip
                          contentStyle={{ 
                            backgroundColor: "var(--heroui-content1)", 
                            borderColor: "var(--heroui-divider)" 
                          }}
                        />
                        <Legend />
                        <Bar name="Actions" dataKey="actions" fill="var(--heroui-primary)" />
                        <Bar name="Success Rate (%)" dataKey="success" fill="var(--heroui-success)" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardBody>
              </Card>
              
              <Card className="border border-divider">
                <CardHeader>
                  <h3 className="text-lg font-semibold">Pass Distribution</h3>
                </CardHeader>
                <CardBody>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={passTypeData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                          animationDuration={1500}
                        >
                          {passTypeData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip
                          contentStyle={{ 
                            backgroundColor: "var(--heroui-content1)", 
                            borderColor: "var(--heroui-divider)" 
                          }}
                          formatter={(value) => [`${value}%`, 'Percentage']}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </CardBody>
              </Card>
            </div>
          </div>
        </Tab>
        
        <Tab
          key="engagement"
          title={
            <div className="flex items-center gap-2">
              <Icon icon="lucide:users" />
              <span>Engagement</span>
            </div>
          }
        >
          <div className="mt-6 grid grid-cols-1 gap-6">
            <Card className="border border-divider">
              <CardHeader>
                <h3 className="text-lg font-semibold">Profile & Video Views</h3>
              </CardHeader>
              <CardBody>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                      data={viewerData}
                      margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--heroui-default-200)" />
                      <XAxis dataKey="month" stroke="var(--heroui-foreground-500)" />
                      <YAxis stroke="var(--heroui-foreground-500)" />
                      <Tooltip
                        contentStyle={{ 
                          backgroundColor: "var(--heroui-content1)", 
                          borderColor: "var(--heroui-divider)" 
                        }}
                      />
                      <Legend />
                      <defs>
                        <linearGradient id="colorScouts" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="var(--heroui-primary)" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="var(--heroui-primary)" stopOpacity={0.1}/>
                        </linearGradient>
                        <linearGradient id="colorFans" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="var(--heroui-secondary)" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="var(--heroui-secondary)" stopOpacity={0.1}/>
                        </linearGradient>
                      </defs>
                      <Area
                        type="monotone"
                        dataKey="scouts"
                        stroke="var(--heroui-primary)"
                        fillOpacity={1}
                        fill="url(#colorScouts)"
                        stackId="1"
                        animationDuration={1500}
                      />
                      <Area
                        type="monotone"
                        dataKey="fans"
                        stroke="var(--heroui-secondary)"
                        fillOpacity={1}
                        fill="url(#colorFans)"
                        stackId="1"
                        animationDuration={1500}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardBody>
            </Card>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="border border-divider">
                <CardBody className="flex flex-col items-center justify-center py-6">
                  <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mb-2">
                    <span className="font-bold text-white text-2xl">49</span>
                  </div>
                  <h3 className="font-semibold">Scout Views</h3>
                  <div className="flex items-center gap-1 text-success mt-1">
                    <Icon icon="lucide:trending-up" />
                    <span className="text-sm">+15 this month</span>
                  </div>
                </CardBody>
              </Card>
              
              <Card className="border border-divider">
                <CardBody className="flex flex-col items-center justify-center py-6">
                  <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-2">
                    <span className="font-bold text-white text-2xl">2.1k</span>
                  </div>
                  <h3 className="font-semibold">Fan Views</h3>
                  <div className="flex items-center gap-1 text-success mt-1">
                    <Icon icon="lucide:trending-up" />
                    <span className="text-sm">+450 this month</span>
                  </div>
                </CardBody>
              </Card>
              
              <Card className="border border-divider">
                <CardBody className="flex flex-col items-center justify-center py-6">
                  <div className="w-16 h-16 rounded-full bg-success flex items-center justify-center mb-2">
                    <span className="font-bold text-white text-2xl">517</span>
                  </div>
                  <h3 className="font-semibold">Video Likes</h3>
                  <div className="flex items-center gap-1 text-success mt-1">
                    <Icon icon="lucide:trending-up" />
                    <span className="text-sm">+124 this month</span>
                  </div>
                </CardBody>
              </Card>
            </div>
          </div>
        </Tab>
        
        <Tab
          key="comparison"
          title={
            <div className="flex items-center gap-2">
              <Icon icon="lucide:git-compare" />
              <span>Comparison</span>
            </div>
          }
        >
          <div className="mt-6">
            <Card className="border border-divider">
              <CardHeader className="flex justify-between">
                <h3 className="text-lg font-semibold">Compare with Other Players</h3>
                <Button
                  size="sm"
                  color="primary"
                  variant="flat"
                  startContent={<Icon icon="lucide:plus" />}
                >
                  Add Player
                </Button>
              </CardHeader>
              <CardBody>
                <div className="flex flex-col items-center justify-center py-12">
                  <Icon icon="lucide:git-compare" className="text-6xl text-default-300 mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Player Comparison</h3>
                  <p className="text-default-500 mb-6 text-center max-w-md">
                    Add players to compare your stats and performance metrics side by side.
                  </p>
                  <Button 
                    color="primary"
                    startContent={<Icon icon="lucide:plus" />}
                  >
                    Add Player to Compare
                  </Button>
                </div>
              </CardBody>
            </Card>
          </div>
        </Tab>
        
        <Tab
          key="reports"
          title={
            <div className="flex items-center gap-2">
              <Icon icon="lucide:file-text" />
              <span>Reports</span>
            </div>
          }
        >
          <div className="mt-6">
            <Card className="border border-divider">
              <CardHeader className="flex justify-between">
                <h3 className="text-lg font-semibold">Performance Reports</h3>
                <Button
                  size="sm"
                  color="primary"
                  variant="flat"
                  startContent={<Icon icon="lucide:download" />}
                >
                  Export PDF
                </Button>
              </CardHeader>
              <CardBody>
                <div className="flex flex-col gap-4">
                  <div className="border border-divider rounded-lg p-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                        <Icon icon="lucide:file-text" className="text-primary" />
                      </div>
                      <div>
                        <h4 className="font-medium">July 2023 Performance Report</h4>
                        <p className="text-sm text-default-500">Generated on August 1, 2023</p>
                      </div>
                    </div>
                    <Button
                      isIconOnly
                      variant="flat"
                      size="sm"
                    >
                      <Icon icon="lucide:download" />
                    </Button>
                  </div>
                  
                  <div className="border border-divider rounded-lg p-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                        <Icon icon="lucide:file-text" className="text-primary" />
                      </div>
                      <div>
                        <h4 className="font-medium">June 2023 Performance Report</h4>
                        <p className="text-sm text-default-500">Generated on July 1, 2023</p>
                      </div>
                    </div>
                    <Button
                      isIconOnly
                      variant="flat"
                      size="sm"
                    >
                      <Icon icon="lucide:download" />
                    </Button>
                  </div>
                  
                  <div className="border border-divider rounded-lg p-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                        <Icon icon="lucide:file-text" className="text-primary" />
                      </div>
                      <div>
                        <h4 className="font-medium">May 2023 Performance Report</h4>
                        <p className="text-sm text-default-500">Generated on June 1, 2023</p>
                      </div>
                    </div>
                    <Button
                      isIconOnly
                      variant="flat"
                      size="sm"
                    >
                      <Icon icon="lucide:download" />
                    </Button>
                  </div>
                </div>
              </CardBody>
            </Card>
          </div>
        </Tab>
      </Tabs>
    </div>
  );
};

export default PlayerAnalytics;