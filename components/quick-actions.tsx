import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Target, BarChart3, AlertTriangle, Download, RefreshCw, Settings } from "lucide-react"

export function QuickActions() {
  const actions = [
    {
      title: "Run Prediction",
      description: "Generate new debris risk analysis",
      icon: Target,
      href: "/prediction",
      variant: "default" as const,
    },
    {
      title: "View Analysis",
      description: "Access detailed risk reports",
      icon: BarChart3,
      href: "/analysis",
      variant: "outline" as const,
    },
    {
      title: "Alert Center",
      description: "Manage active alerts and notifications",
      icon: AlertTriangle,
      href: "/alerts",
      variant: "outline" as const,
    },
    {
      title: "Export Data",
      description: "Download current orbital data",
      icon: Download,
      href: "#",
      variant: "outline" as const,
    },
    {
      title: "Refresh Data",
      description: "Update tracking information",
      icon: RefreshCw,
      href: "#",
      variant: "outline" as const,
    },
    {
      title: "System Settings",
      description: "Configure prediction parameters",
      icon: Settings,
      href: "/settings",
      variant: "outline" as const,
    },
  ]

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-card-foreground">Quick Actions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {actions.map((action, index) => {
            const Icon = action.icon
            return (
              <Button
                key={index}
                variant={action.variant}
                className="h-auto p-4 flex flex-col items-start space-y-2 text-left"
              >
                <div className="flex items-center space-x-2">
                  <Icon className="h-5 w-5" />
                  <span className="font-medium">{action.title}</span>
                </div>
                <p className="text-sm text-muted-foreground">{action.description}</p>
              </Button>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
