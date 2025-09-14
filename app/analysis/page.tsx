import { AuthGuard } from "@/components/auth-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { RiskAnalysisOverview } from "@/components/risk-analysis-overview"
import { HistoricalTrends } from "@/components/historical-trends"
import { RiskMatrix } from "@/components/risk-matrix"
import { DetailedReports } from "@/components/detailed-reports"
import { BarChart3 } from "lucide-react"

export default function AnalysisPage() {
  return (
    <AuthGuard>
      <DashboardLayout>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground flex items-center">
                <BarChart3 className="mr-3 h-8 w-8 text-primary" />
                Risk Analysis Center
              </h1>
              <p className="text-muted-foreground">
                Comprehensive debris risk assessment and historical trend analysis
              </p>
            </div>
          </div>

          <RiskAnalysisOverview />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <HistoricalTrends />
            <RiskMatrix />
          </div>

          <DetailedReports />
        </div>
      </DashboardLayout>
    </AuthGuard>
  )
}
