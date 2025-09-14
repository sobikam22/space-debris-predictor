import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Grid3X3, AlertTriangle } from "lucide-react"

export function RiskMatrix() {
  const riskLevels = [
    { probability: "Very High", impact: "Catastrophic", level: "critical", count: 2 },
    { probability: "High", impact: "Major", level: "high", count: 8 },
    { probability: "Medium", impact: "Moderate", level: "medium", count: 23 },
    { probability: "Low", impact: "Minor", level: "low", count: 156 },
    { probability: "Very Low", impact: "Negligible", level: "minimal", count: 2847 },
  ]

  const getRiskColor = (level: string) => {
    switch (level) {
      case "critical":
        return "bg-red-600 text-white"
      case "high":
        return "bg-orange-500 text-white"
      case "medium":
        return "bg-yellow-500 text-white"
      case "low":
        return "bg-blue-500 text-white"
      case "minimal":
        return "bg-green-500 text-white"
      default:
        return "bg-gray-500 text-white"
    }
  }

  const matrixData = [
    ["Critical", "Critical", "Critical", "High", "Medium"],
    ["Critical", "Critical", "High", "Medium", "Low"],
    ["Critical", "High", "Medium", "Low", "Low"],
    ["High", "Medium", "Low", "Low", "Minimal"],
    ["Medium", "Low", "Low", "Minimal", "Minimal"],
  ]

  const impactLabels = ["Catastrophic", "Major", "Moderate", "Minor", "Negligible"]
  const probabilityLabels = ["Very High", "High", "Medium", "Low", "Very Low"]

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-card-foreground flex items-center">
          <Grid3X3 className="mr-2 h-5 w-5" />
          Risk Assessment Matrix
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Risk Matrix Grid */}
        <div className="space-y-2">
          <div className="text-sm font-medium text-card-foreground mb-3">Probability vs Impact Matrix</div>
          <div className="grid grid-cols-6 gap-1 text-xs">
            {/* Header row */}
            <div className="p-2 text-center font-medium text-muted-foreground"></div>
            {impactLabels.map((label, index) => (
              <div key={index} className="p-2 text-center font-medium text-muted-foreground bg-muted rounded">
                {label}
              </div>
            ))}

            {/* Matrix rows */}
            {probabilityLabels.map((probLabel, probIndex) => (
              <>
                <div key={probLabel} className="p-2 text-center font-medium text-muted-foreground bg-muted rounded">
                  {probLabel}
                </div>
                {matrixData[probIndex].map((cellValue, impactIndex) => (
                  <div
                    key={`${probIndex}-${impactIndex}`}
                    className={`p-2 text-center text-xs font-medium rounded ${getRiskColor(cellValue.toLowerCase())}`}
                  >
                    {cellValue}
                  </div>
                ))}
              </>
            ))}
          </div>
        </div>

        {/* Risk Distribution */}
        <div className="space-y-3">
          <h4 className="text-sm font-medium text-card-foreground">Current Risk Distribution</h4>
          <div className="space-y-2">
            {riskLevels.map((risk, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center space-x-3">
                  <Badge className={getRiskColor(risk.level)}>
                    {risk.level === "critical" && <AlertTriangle className="w-3 h-3 mr-1" />}
                    {risk.level.charAt(0).toUpperCase() + risk.level.slice(1)}
                  </Badge>
                  <div>
                    <p className="text-sm font-medium text-card-foreground">
                      {risk.probability} Probability, {risk.impact} Impact
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-card-foreground">{risk.count}</p>
                  <p className="text-xs text-muted-foreground">objects</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Risk Thresholds */}
        <div className="p-4 bg-muted/50 rounded-lg">
          <h4 className="text-sm font-medium text-card-foreground mb-2">Risk Thresholds</h4>
          <div className="text-xs text-muted-foreground space-y-1">
            <p>• Critical: Probability &gt; 1:1,000 AND Impact &gt; $100M</p>
            <p>• High: Probability &gt; 1:10,000 OR Impact &gt; $50M</p>
            <p>• Medium: Probability &gt; 1:100,000 OR Impact &gt; $10M</p>
            <p>• Low: Probability &gt; 1:1,000,000 OR Impact &gt; $1M</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
