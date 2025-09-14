import { AuthGuard } from "@/components/auth-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { MetricsOverview } from "@/components/metrics-overview"
import { RecentAlerts } from "@/components/recent-alerts"
import { OrbitVisualization } from "@/components/orbit-visualization"
import { QuickActions } from "@/components/quick-actions"

export default function DashboardPage() {
  return (
    <AuthGuard>
      <DashboardLayout>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Mission Control Dashboard</h1>
              <p className="text-muted-foreground">Real-time space debris monitoring and risk assessment</p>
            </div>
            <div className="text-sm text-muted-foreground">Last updated: {new Date().toLocaleTimeString()}</div>
          </div>

          <MetricsOverview />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <OrbitVisualization />
            <RecentAlerts />
          </div>

          <QuickActions />
        </div>
      </DashboardLayout>
    </AuthGuard>
  )
}
