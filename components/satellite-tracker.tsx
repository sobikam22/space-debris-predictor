"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Search, Target, Satellite, AlertTriangle, Eye } from "lucide-react"

export function SatelliteTracker() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedSatellite, setSelectedSatellite] = useState<string | null>(null)

  const trackedObjects = [
    {
      id: "25544",
      name: "International Space Station",
      type: "Space Station",
      altitude: 408.2,
      velocity: 7.66,
      inclination: 51.64,
      period: 92.68,
      nextPass: "14:23 UTC",
      riskLevel: "low",
      status: "operational",
    },
    {
      id: "20580",
      name: "Hubble Space Telescope",
      type: "Observatory",
      altitude: 547.0,
      velocity: 7.59,
      inclination: 28.47,
      period: 95.42,
      nextPass: "16:45 UTC",
      riskLevel: "low",
      status: "operational",
    },
    {
      id: "48274",
      name: "Starlink-4829",
      type: "Communication",
      altitude: 550.5,
      velocity: 7.58,
      inclination: 53.22,
      period: 95.64,
      nextPass: "12:17 UTC",
      riskLevel: "medium",
      status: "operational",
    },
    {
      id: "34454",
      name: "Cosmos-2251 Debris",
      type: "Debris",
      altitude: 776.8,
      velocity: 7.35,
      inclination: 74.04,
      period: 100.32,
      nextPass: "18:52 UTC",
      riskLevel: "high",
      status: "uncontrolled",
    },
    {
      id: "37849",
      name: "Fengyun-1C Fragment",
      type: "Debris",
      altitude: 865.2,
      velocity: 7.28,
      inclination: 98.83,
      period: 102.94,
      nextPass: "20:31 UTC",
      riskLevel: "critical",
      status: "uncontrolled",
    },
  ]

  const getRiskColor = (level: string) => {
    switch (level) {
      case "critical":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
      case "high":
        return "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200"
      case "medium":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
      case "low":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "operational":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      case "uncontrolled":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
    }
  }

  const filteredObjects = trackedObjects.filter(
    (obj) =>
      obj.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      obj.id.includes(searchTerm) ||
      obj.type.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-card-foreground flex items-center">
          <Target className="mr-2 h-5 w-5" />
          Object Tracker
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by name, NORAD ID, or type..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Tracked Objects List */}
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {filteredObjects.map((obj) => (
            <div
              key={obj.id}
              className={`p-4 border rounded-lg cursor-pointer transition-all ${
                selectedSatellite === obj.id ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
              }`}
              onClick={() => setSelectedSatellite(selectedSatellite === obj.id ? null : obj.id)}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <Satellite className="h-4 w-4 text-primary" />
                    <h4 className="font-medium text-card-foreground">{obj.name}</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">NORAD ID: {obj.id}</p>
                </div>
                <div className="flex space-x-2">
                  <Badge className={getRiskColor(obj.riskLevel)}>
                    {obj.riskLevel === "critical" && <AlertTriangle className="w-3 h-3 mr-1" />}
                    {obj.riskLevel}
                  </Badge>
                  <Badge className={getStatusColor(obj.status)}>{obj.status}</Badge>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Type</p>
                  <p className="font-medium text-card-foreground">{obj.type}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Next Pass</p>
                  <p className="font-medium text-card-foreground">{obj.nextPass}</p>
                </div>
              </div>

              {selectedSatellite === obj.id && (
                <div className="mt-4 pt-4 border-t border-border space-y-3">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Altitude</p>
                      <p className="font-medium text-card-foreground">{obj.altitude} km</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Velocity</p>
                      <p className="font-medium text-card-foreground">{obj.velocity} km/s</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Inclination</p>
                      <p className="font-medium text-card-foreground">{obj.inclination}°</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Period</p>
                      <p className="font-medium text-card-foreground">{obj.period} min</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Tracking Confidence</span>
                      <span className="text-card-foreground">{obj.status === "operational" ? "98%" : "76%"}</span>
                    </div>
                    <Progress value={obj.status === "operational" ? 98 : 76} />
                  </div>

                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                      <Eye className="mr-2 h-4 w-4" />
                      Track
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                      <Target className="mr-2 h-4 w-4" />
                      Predict
                    </Button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {filteredObjects.length === 0 && (
          <div className="text-center py-8">
            <Satellite className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-semibold text-card-foreground">No objects found</h3>
            <p className="text-sm text-muted-foreground">Try adjusting your search criteria</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
