"use client"

import { useState } from "react"
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { KPIGrid } from "@/components/kpi-grid"
import { ChartsSection } from "@/components/charts-section"
import { RecentActivity } from "@/components/recent-activity"
import { ExportDialog } from "@/components/export-dialog"

export default function Dashboard() {
  const [dateRange, setDateRange] = useState({
    from: new Date(2024, 0, 1),
    to: new Date()
  })

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <AppSidebar />
        <main className="flex-1 flex flex-col overflow-hidden">
          <DashboardHeader dateRange={dateRange} setDateRange={setDateRange} />
          
          <div className="flex-1 overflow-auto p-6 space-y-6">
            <KPIGrid />
            <ChartsSection />
            <RecentActivity />
          </div>
        </main>
      </div>
      <ExportDialog />
    </SidebarProvider>
  )
}
