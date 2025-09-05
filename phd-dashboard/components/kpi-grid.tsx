"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  TrendingUp,
  TrendingDown,
  Users,
  DollarSign,
  BookOpen,
  Brain,
  FileText,
  GraduationCap,
  Clock,
  Target
} from "lucide-react"
import { cn } from "@/lib/utils"

const kpiData = [
  {
    title: "Monthly Revenue",
    value: "$127,450",
    change: "+12.5%",
    trend: "up",
    icon: DollarSign,
    description: "vs last month",
    target: 85,
    color: "text-green-600"
  },
  {
    title: "Active Users",
    value: "8,247",
    change: "+8.2%",
    trend: "up",
    icon: Users,
    description: "PhD researchers",
    target: 92,
    color: "text-blue-600"
  },
  {
    title: "Literature Reviews",
    value: "1,834",
    change: "+15.3%",
    trend: "up",
    icon: BookOpen,
    description: "completed this month",
    target: 78,
    color: "text-purple-600"
  },
  {
    title: "AI Citations Processed",
    value: "247K",
    change: "+23.1%",
    trend: "up",
    icon: Brain,
    description: "citations analyzed",
    target: 95,
    color: "text-orange-600"
  },
  {
    title: "Avg. Review Time",
    value: "4.2 days",
    change: "-18.5%",
    trend: "down",
    icon: Clock,
    description: "time to completion",
    target: 88,
    color: "text-green-600"
  },
  {
    title: "Institution Partners",
    value: "156",
    change: "+6.8%",
    trend: "up",
    icon: GraduationCap,
    description: "universities",
    target: 65,
    color: "text-indigo-600"
  },
  {
    title: "Research Papers",
    value: "12,847",
    change: "+19.4%",
    trend: "up",
    icon: FileText,
    description: "in database",
    target: 82,
    color: "text-cyan-600"
  },
  {
    title: "Success Rate",
    value: "94.7%",
    change: "+2.1%",
    trend: "up",
    icon: Target,
    description: "review completion",
    target: 95,
    color: "text-emerald-600"
  }
]

export function KPIGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {kpiData.map((kpi, index) => (
        <Card key={index} className="premium-shadow hover:premium-shadow-lg transition-all duration-200 border-0 bg-card/50 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {kpi.title}
            </CardTitle>
            <div className={cn("p-2 rounded-lg bg-muted/50", kpi.color)}>
              <kpi.icon className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-baseline justify-between">
                <div className="text-2xl font-bold text-foreground">
                  {kpi.value}
                </div>
                <Badge
                  variant={kpi.trend === "up" ? "default" : "secondary"}
                  className={cn(
                    "text-xs font-medium",
                    kpi.trend === "up" 
                      ? "bg-green-100 text-green-700 hover:bg-green-100 dark:bg-green-900/20 dark:text-green-400" 
                      : "bg-red-100 text-red-700 hover:bg-red-100 dark:bg-red-900/20 dark:text-red-400"
                  )}
                >
                  {kpi.trend === "up" ? (
                    <TrendingUp className="w-3 h-3 mr-1" />
                  ) : (
                    <TrendingDown className="w-3 h-3 mr-1" />
                  )}
                  {kpi.change}
                </Badge>
              </div>
              
              <p className="text-xs text-muted-foreground">
                {kpi.description}
              </p>
              
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Target Progress</span>
                  <span className="font-medium">{kpi.target}%</span>
                </div>
                <Progress 
                  value={kpi.target} 
                  className="h-1.5"
                />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
