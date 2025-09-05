"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts"
import { TrendingUp, Users, BookOpen, DollarSign } from "lucide-react"

const revenueData = [
  { month: "Jan", revenue: 45000, users: 1200, reviews: 340 },
  { month: "Feb", revenue: 52000, users: 1450, reviews: 420 },
  { month: "Mar", revenue: 48000, users: 1380, reviews: 380 },
  { month: "Apr", revenue: 61000, users: 1680, reviews: 520 },
  { month: "May", revenue: 75000, users: 2100, reviews: 680 },
  { month: "Jun", revenue: 88000, users: 2450, reviews: 780 },
  { month: "Jul", revenue: 95000, users: 2680, reviews: 850 },
  { month: "Aug", revenue: 112000, users: 3200, reviews: 920 },
  { month: "Sep", revenue: 127000, users: 3650, reviews: 1100 }
]

const userGrowthData = [
  { month: "Jan", newUsers: 180, activeUsers: 1200, churnRate: 5.2 },
  { month: "Feb", newUsers: 250, activeUsers: 1450, churnRate: 4.8 },
  { month: "Mar", newUsers: 220, activeUsers: 1380, churnRate: 6.1 },
  { month: "Apr", newUsers: 300, activeUsers: 1680, churnRate: 4.2 },
  { month: "May", newUsers: 420, activeUsers: 2100, churnRate: 3.8 },
  { month: "Jun", newUsers: 380, activeUsers: 2450, churnRate: 3.5 },
  { month: "Jul", newUsers: 450, activeUsers: 2680, churnRate: 3.2 },
  { month: "Aug", newUsers: 520, activeUsers: 3200, churnRate: 2.9 },
  { month: "Sep", newUsers: 580, activeUsers: 3650, churnRate: 2.6 }
]

const institutionData = [
  { name: "Universities", value: 65, color: "#3b82f6" },
  { name: "Research Centers", value: 25, color: "#06b6d4" },
  { name: "Private Institutions", value: 10, color: "#8b5cf6" }
]

const researchFieldsData = [
  { field: "Medicine", reviews: 420, citations: 45000 },
  { field: "Computer Science", reviews: 380, citations: 38000 },
  { field: "Psychology", reviews: 290, citations: 32000 },
  { field: "Biology", reviews: 250, citations: 28000 },
  { field: "Engineering", reviews: 220, citations: 25000 },
  { field: "Physics", reviews: 180, citations: 22000 }
]

export function ChartsSection() {
  return (
    <div className="space-y-6">
      <Tabs defaultValue="revenue" className="w-full">
        <TabsList className="grid w-full grid-cols-4 bg-muted/50">
          <TabsTrigger value="revenue" className="flex items-center gap-2">
            <DollarSign className="w-4 h-4" />
            Revenue
          </TabsTrigger>
          <TabsTrigger value="users" className="flex items-center gap-2">
            <Users className="w-4 h-4" />
            Users
          </TabsTrigger>
          <TabsTrigger value="research" className="flex items-center gap-2">
            <BookOpen className="w-4 h-4" />
            Research
          </TabsTrigger>
          <TabsTrigger value="analytics" className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4" />
            Analytics
          </TabsTrigger>
        </TabsList>

        <TabsContent value="revenue" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="premium-shadow border-0 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  Revenue Growth
                  <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                    +12.5% MoM
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={revenueData}>
                    <defs>
                      <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
                    <YAxis stroke="#64748b" fontSize={12} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'white', 
                        border: '1px solid #e2e8f0',
                        borderRadius: '8px',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="revenue"
                      stroke="#3b82f6"
                      strokeWidth={2}
                      fill="url(#revenueGradient)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="premium-shadow border-0 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Institution Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={institutionData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {institutionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="users" className="space-y-6">
          <Card className="premium-shadow border-0 bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                User Growth & Retention
                <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                  97.4% Retention
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={userGrowthData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
                  <YAxis yAxisId="left" stroke="#64748b" fontSize={12} />
                  <YAxis yAxisId="right" orientation="right" stroke="#64748b" fontSize={12} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                    }}
                  />
                  <Legend />
                  <Bar yAxisId="left" dataKey="newUsers" fill="#3b82f6" name="New Users" />
                  <Line yAxisId="right" type="monotone" dataKey="churnRate" stroke="#ef4444" strokeWidth={2} name="Churn Rate %" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="research" className="space-y-6">
          <Card className="premium-shadow border-0 bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Research Fields Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={researchFieldsData} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis type="number" stroke="#64748b" fontSize={12} />
                  <YAxis dataKey="field" type="category" stroke="#64748b" fontSize={12} width={100} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                    }}
                  />
                  <Legend />
                  <Bar dataKey="reviews" fill="#3b82f6" name="Reviews Completed" />
                  <Bar dataKey="citations" fill="#06b6d4" name="Citations Processed" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="premium-shadow border-0 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Monthly Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
                    <YAxis stroke="#64748b" fontSize={12} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'white', 
                        border: '1px solid #e2e8f0',
                        borderRadius: '8px',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                      }}
                    />
                    <Legend />
                    <Line type="monotone" dataKey="users" stroke="#3b82f6" strokeWidth={2} name="Active Users" />
                    <Line type="monotone" dataKey="reviews" stroke="#06b6d4" strokeWidth={2} name="Reviews" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="premium-shadow border-0 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Key Metrics Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-muted/30 rounded-lg">
                  <span className="text-sm font-medium">Average Review Quality</span>
                  <Badge className="bg-green-100 text-green-700">9.2/10</Badge>
                </div>
                <div className="flex justify-between items-center p-3 bg-muted/30 rounded-lg">
                  <span className="text-sm font-medium">Customer Satisfaction</span>
                  <Badge className="bg-blue-100 text-blue-700">96.8%</Badge>
                </div>
                <div className="flex justify-between items-center p-3 bg-muted/30 rounded-lg">
                  <span className="text-sm font-medium">AI Accuracy Rate</span>
                  <Badge className="bg-purple-100 text-purple-700">98.4%</Badge>
                </div>
                <div className="flex justify-between items-center p-3 bg-muted/30 rounded-lg">
                  <span className="text-sm font-medium">Platform Uptime</span>
                  <Badge className="bg-emerald-100 text-emerald-700">99.9%</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
