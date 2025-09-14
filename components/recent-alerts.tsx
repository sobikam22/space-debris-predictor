import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertTriangle, Clock, ExternalLink } from "lucide-react"

export function RecentAlerts() {
  const alerts = [
    {
      id: "ALT-2024-001",
      type: "High Risk",
      title: "Potential Conjunction Event",
      description: "Starlink-4829 and Cosmos-2251 debris fragment",
      time: "2 hours ago",
      probability: "1:2,847",
      severity: "high",
    },
    {
      id: "ALT-2024-002",
      type: "Medium Risk",
      title: "Close Approach Warning",
      description: "ISS and cataloged debris object 45832",
      time: "4 hours ago",
      probability: "1:15,432",
      severity: "medium",
    },
    {
      id: "ALT-2024-003",
      type: "Low Risk",
      title: "Tracking Update Required",
      description: "OneWeb-0234 orbital parameters updated",
      time: "6 hours ago",
      probability: "1:89,234",
      severity: "low",
    },
  ]

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
      case "medium":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
      case "low":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
    }
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-card-foreground flex items-center">
            <AlertTriangle className="mr-2 h-5 w-5" />
            Recent Alerts
          </CardTitle>
          <Button variant="outline" size="sm">
            View All
            <ExternalLink className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {alerts.map((alert) => (
          <div key={alert.id} className="border border-border rounded-lg p-4 space-y-3">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <Badge className={getSeverityColor(alert.severity)}>{alert.type}</Badge>
                  <span className="text-sm text-muted-foreground">#{alert.id}</span>
                </div>
                <h4 className="font-medium text-card-foreground">{alert.title}</h4>
                <p className="text-sm text-muted-foreground">{alert.description}</p>
              </div>
            </div>
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center text-muted-foreground">
                <Clock className="mr-1 h-3 w-3" />
                {alert.time}
              </div>
              <div className="text-card-foreground font-medium">Risk: {alert.probability}</div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
