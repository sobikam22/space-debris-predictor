import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, AlertTriangle, Satellite } from "lucide-react"

export function MetricsOverview() {
  const metrics = [
    {
      title: "Active Debris Objects",
      value: "34,128",
      change: "+127",
      trend: "up",
      icon: AlertTriangle,
      description: "Tracked objects >10cm",
    },
    {
      title: "High-Risk Conjunctions",
      value: "23",
      change: "-5",
      trend: "down",
      icon: TrendingDown,
      description: "Next 72 hours",
    },
    {
      title: "Active Satellites",
      value: "8,261",
      change: "+12",
      trend: "up",
      icon: Satellite,
      description: "Operational spacecraft",
    },
    {
      title: "Collision Probability",
      value: "0.0034%",
      change: "-0.0012%",
      trend: "down",
      icon: TrendingUp,
      description: "Average risk level",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {metrics.map((metric, index) => {
        const Icon = metric.icon
        return (
          <Card key={index} className="bg-card border-border">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-card-foreground">{metric.title}</CardTitle>
              <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-card-foreground">{metric.value}</div>
              <div className="flex items-center space-x-2 mt-2">
                <Badge
                  variant={metric.trend === "up" ? "default" : "secondary"}
                  className={`text-xs ${
                    metric.trend === "up"
                      ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                      : "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                  }`}
                >
                  {metric.change}
                </Badge>
                <p className="text-xs text-muted-foreground">{metric.description}</p>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
