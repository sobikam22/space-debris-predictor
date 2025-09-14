import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, TrendingDown, AlertTriangle, Shield, Target, Activity } from "lucide-react"

export function RiskAnalysisOverview() {
  const riskMetrics = [
    {
      title: "Overall Risk Level",
      value: "Medium",
      score: 65,
      trend: "down",
      change: "-5%",
      icon: Shield,
      color: "text-yellow-600",
      bgColor: "bg-yellow-100 dark:bg-yellow-900",
    },
    {
      title: "Critical Conjunctions",
      value: "8",
      score: 32,
      trend: "up",
      change: "+2",
      icon: AlertTriangle,
      color: "text-red-600",
      bgColor: "bg-red-100 dark:bg-red-900",
    },
    {
      title: "Tracking Accuracy",
      value: "97.3%",
      score: 97,
      trend: "up",
      change: "+0.8%",
      icon: Target,
      color: "text-green-600",
      bgColor: "bg-green-100 dark:bg-green-900",
    },
    {
      title: "System Health",
      value: "Optimal",
      score: 94,
      trend: "up",
      change: "+1.2%",
      icon: Activity,
      color: "text-blue-600",
      bgColor: "bg-blue-100 dark:bg-blue-900",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {riskMetrics.map((metric, index) => {
        const Icon = metric.icon
        const TrendIcon = metric.trend === "up" ? TrendingUp : TrendingDown
        return (
          <Card key={index} className="bg-card border-border">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-card-foreground">{metric.title}</CardTitle>
              <div className={`p-2 rounded-full ${metric.bgColor}`}>
                <Icon className={`h-4 w-4 ${metric.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-card-foreground mb-2">{metric.value}</div>
              <Progress value={metric.score} className="mb-2" />
              <div className="flex items-center space-x-2">
                <Badge
                  variant={metric.trend === "up" ? "default" : "secondary"}
                  className={`text-xs ${
                    metric.trend === "up"
                      ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                      : "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                  }`}
                >
                  <TrendIcon className="w-3 h-3 mr-1" />
                  {metric.change}
                </Badge>
                <span className="text-xs text-muted-foreground">vs last week</span>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
