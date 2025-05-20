import React from "react";
import { Card, CardBody, CardHeader, Tabs, Tab } from "@heroui/react";
import { Icon } from "@iconify/react";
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
  Area
} from "recharts";

// Sample performance data
const performanceData = [
  { month: "Jan", rating: 6.5, goals: 1, assists: 0, minutes: 180 },
  { month: "Feb", rating: 7.2, goals: 2, assists: 1, minutes: 270 },
  { month: "Mar", rating: 6.8, goals: 1, assists: 2, minutes: 360 },
  { month: "Apr", rating: 7.5, goals: 3, assists: 1, minutes: 270 },
  { month: "May", rating: 8.1, goals: 2, assists: 3, minutes: 360 },
  { month: "Jun", rating: 7.9, goals: 2, assists: 2, minutes: 270 },
  { month: "Jul", rating: 8.3, goals: 4, assists: 1, minutes: 360 },
];

const PerformanceChart: React.FC = () => {
  const [selected, setSelected] = React.useState("rating");
  
  return (
    <Card className="border border-divider">
      <CardHeader className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold">Performance Analytics</h3>
          <p className="text-default-500 text-sm">Track your progress over time</p>
        </div>
        <div className="flex items-center gap-2">
          <Icon icon="lucide:bar-chart-2" className="text-primary" />
        </div>
      </CardHeader>
      
      <CardBody>
        <Tabs 
          aria-label="Performance metrics" 
          selectedKey={selected} 
          onSelectionChange={setSelected}
          color="primary"
          variant="underlined"
          classNames={{
            tabList: "gap-6",
            cursor: "w-full bg-primary",
            tab: "max-w-fit px-0 h-12",
          }}
        >
          <Tab 
            key="rating" 
            title={
              <div className="flex items-center gap-2">
                <Icon icon="lucide:star" />
                <span>Rating</span>
              </div>
            }
          >
            <div className="h-80 w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={performanceData}
                  margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--heroui-default-200)" />
                  <XAxis dataKey="month" stroke="var(--heroui-foreground-500)" />
                  <YAxis domain={[0, 10]} stroke="var(--heroui-foreground-500)" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: "var(--heroui-content1)", 
                      borderColor: "var(--heroui-divider)" 
                    }} 
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="rating"
                    stroke="var(--heroui-primary)"
                    strokeWidth={2}
                    activeDot={{ r: 8 }}
                    animationDuration={1500}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Tab>
          
          <Tab 
            key="goals" 
            title={
              <div className="flex items-center gap-2">
                <Icon icon="lucide:target" />
                <span>Goals</span>
              </div>
            }
          >
            <div className="h-80 w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={performanceData}
                  margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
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
                    <linearGradient id="colorGoals" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--heroui-primary)" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="var(--heroui-primary)" stopOpacity={0.1}/>
                    </linearGradient>
                  </defs>
                  <Area
                    type="monotone"
                    dataKey="goals"
                    stroke="var(--heroui-primary)"
                    fillOpacity={1}
                    fill="url(#colorGoals)"
                    animationDuration={1500}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Tab>
          
          <Tab 
            key="assists" 
            title={
              <div className="flex items-center gap-2">
                <Icon icon="lucide:helping-hand" />
                <span>Assists</span>
              </div>
            }
          >
            <div className="h-80 w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={performanceData}
                  margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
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
                    <linearGradient id="colorAssists" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--heroui-secondary)" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="var(--heroui-secondary)" stopOpacity={0.1}/>
                    </linearGradient>
                  </defs>
                  <Area
                    type="monotone"
                    dataKey="assists"
                    stroke="var(--heroui-secondary)"
                    fillOpacity={1}
                    fill="url(#colorAssists)"
                    animationDuration={1500}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Tab>
          
          <Tab 
            key="minutes" 
            title={
              <div className="flex items-center gap-2">
                <Icon icon="lucide:clock" />
                <span>Minutes</span>
              </div>
            }
          >
            <div className="h-80 w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={performanceData}
                  margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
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
                    <linearGradient id="colorMinutes" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--heroui-warning)" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="var(--heroui-warning)" stopOpacity={0.1}/>
                    </linearGradient>
                  </defs>
                  <Area
                    type="monotone"
                    dataKey="minutes"
                    stroke="var(--heroui-warning)"
                    fillOpacity={1}
                    fill="url(#colorMinutes)"
                    animationDuration={1500}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Tab>
        </Tabs>
      </CardBody>
    </Card>
  );
};

export default PerformanceChart;