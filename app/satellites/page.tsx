import { AuthGuard } from "@/components/auth-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { SatelliteTracker } from "@/components/satellite-tracker"
import { OrbitVisualization3D } from "@/components/orbit-visualization-3d"
import { SatelliteList } from "@/components/satellite-list"
import { TrackingControls } from "@/components/tracking-controls"
import { Satellite } from "lucide-react"

export default function SatellitesPage() {
  return (
    <AuthGuard>
      <DashboardLayout>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground flex items-center">
                <Satellite className="mr-3 h-8 w-8 text-primary" />
                Satellite Tracking Center
              </h1>
              <p className="text-muted-foreground">Real-time satellite positions and orbital visualization</p>
            </div>
          </div>

          <TrackingControls />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <OrbitVisualization3D />
            <SatelliteTracker />
          </div>

          <SatelliteList />
        </div>
      </DashboardLayout>
    </AuthGuard>
  )
}
