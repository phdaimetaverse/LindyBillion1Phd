"use client"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  BarChart3,
  BookOpen,
  Users,
  FileText,
  Settings,
  HelpCircle,
  TrendingUp,
  Database,
  Brain,
  Zap,
  GraduationCap,
  Building2
} from "lucide-react"

const navigation = [
  {
    title: "Analytics",
    items: [
      { title: "Overview", icon: BarChart3, url: "/", active: true },
      { title: "Revenue", icon: TrendingUp, url: "/revenue" },
      { title: "Users", icon: Users, url: "/users" },
      { title: "Research Metrics", icon: Brain, url: "/research" },
    ]
  },
  {
    title: "Literature Reviews",
    items: [
      { title: "Active Reviews", icon: BookOpen, url: "/reviews" },
      { title: "Templates", icon: FileText, url: "/templates" },
      { title: "Citations", icon: Database, url: "/citations" },
      { title: "AI Insights", icon: Zap, url: "/insights" },
    ]
  },
  {
    title: "Academic",
    items: [
      { title: "Institutions", icon: Building2, url: "/institutions" },
      { title: "PhD Programs", icon: GraduationCap, url: "/programs" },
    ]
  },
  {
    title: "System",
    items: [
      { title: "Settings", icon: Settings, url: "/settings" },
      { title: "Help", icon: HelpCircle, url: "/help" },
    ]
  }
]

export function AppSidebar() {
  return (
    <Sidebar className="border-r border-border bg-sidebar">
      <SidebarHeader className="p-6 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <Brain className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-sidebar-foreground">LitReview AI</h2>
            <p className="text-sm text-muted-foreground">Enterprise Dashboard</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="px-4 py-6">
        {navigation.map((group) => (
          <SidebarGroup key={group.title}>
            <SidebarGroupLabel className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">
              {group.title}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      isActive={item.active}
                      className="w-full justify-start gap-3 px-3 py-2.5 rounded-lg hover:bg-sidebar-accent transition-colors"
                    >
                      <a href={item.url}>
                        <item.icon className="w-4 h-4" />
                        <span className="font-medium">{item.title}</span>
                        {item.title === "Active Reviews" && (
                          <Badge variant="secondary" className="ml-auto text-xs">
                            247
                          </Badge>
                        )}
                        {item.title === "AI Insights" && (
                          <Badge variant="outline" className="ml-auto text-xs bg-accent/10 text-accent border-accent/20">
                            New
                          </Badge>
                        )}
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter className="p-4 border-t border-border">
        <div className="flex items-center gap-3 p-3 rounded-lg bg-sidebar-accent/50">
          <Avatar className="w-8 h-8">
            <AvatarImage src="/api/placeholder/32/32" />
            <AvatarFallback className="bg-primary text-primary-foreground text-sm font-medium">
              MA
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-sidebar-foreground truncate">Mirza Admin</p>
            <p className="text-xs text-muted-foreground truncate">Enterprise Plan</p>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
