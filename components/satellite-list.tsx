"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, Filter, Download, Eye, Target, AlertTriangle, Loader2 } from "lucide-react"
import { spaceTrackAPI, type Satellite } from "@/lib/api"

export function SatelliteList() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState("all")
  const [filterRisk, setFilterRisk] = useState("all")
  const [satellites, setSatellites] = useState<Satellite[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    loadSatellites()
  }, [])

  const loadSatellites = async () => {
    try {
      setIsLoading(true)
      const response = await spaceTrackAPI.getSatellites()
      setSatellites(response.satellites)
    } catch (err) {
      console.error('Failed to load satellites:', err)
      setError('Failed to load satellite catalog')
    } finally {
      setIsLoading(false)
    }
  }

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

  // Mock risk levels for now - in real app this would come from API
  const getMockRiskLevel = (sat: Satellite) => {
    const name = sat.name.toLowerCase()
    if (name.includes('debris') || name.includes('fragment')) return 'high'
    if (name.includes('starlink') || name.includes('oneweb')) return 'medium'
    return 'low'
  }

  const filteredSatellites = satellites.filter((sat) => {
    const matchesSearch =
      sat.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sat.norad_id.includes(searchTerm) ||
      sat.object_type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sat.country.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = filterType === "all" || sat.object_type.toLowerCase().includes(filterType.toLowerCase())
    const riskLevel = getMockRiskLevel(sat)
    const matchesRisk = filterRisk === "all" || riskLevel === filterRisk
    return matchesSearch && matchesType && matchesRisk
  })

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-card-foreground">Satellite Database</CardTitle>
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export Data
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search satellites, debris, or NORAD ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="w-48">
              <Filter className="mr-2 h-4 w-4" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="space station">Space Stations</SelectItem>
              <SelectItem value="communication">Communication</SelectItem>
              <SelectItem value="observatory">Observatory</SelectItem>
              <SelectItem value="debris">Debris</SelectItem>
            </SelectContent>
          </Select>
          <Select value={filterRisk} onValueChange={setFilterRisk}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Risk Levels</SelectItem>
              <SelectItem value="critical">Critical</SelectItem>
              <SelectItem value="high">High</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="low">Low</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Satellite Table */}
        <div className="border rounded-lg">
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              <span className="ml-2 text-muted-foreground">Loading satellites...</span>
            </div>
          ) : error ? (
            <div className="text-center py-12 text-muted-foreground">
              <AlertTriangle className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <h3 className="font-semibold text-card-foreground">Error loading satellites</h3>
              <p className="text-sm">{error}</p>
              <Button variant="outline" size="sm" onClick={loadSatellites} className="mt-4">
                Retry
              </Button>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Object</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Country</TableHead>
                  <TableHead>Launch Date</TableHead>
                  <TableHead>Risk Level</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredSatellites.map((satellite) => {
                  const riskLevel = getMockRiskLevel(satellite)
                  return (
                    <TableRow key={satellite.norad_id}>
                      <TableCell>
                        <div>
                          <div className="font-medium text-card-foreground">{satellite.name}</div>
                          <div className="text-sm text-muted-foreground">NORAD: {satellite.norad_id}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{satellite.object_type}</Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{satellite.country}</TableCell>
                      <TableCell className="text-muted-foreground">{satellite.launch_date || 'Unknown'}</TableCell>
                      <TableCell>
                        <Badge className={getRiskColor(riskLevel)}>
                          {riskLevel === "critical" && <AlertTriangle className="w-3 h-3 mr-1" />}
                          {riskLevel}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Target className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          )}
        </div>

        {filteredSatellites.length === 0 && (
          <div className="text-center py-8">
            <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-semibold text-card-foreground">No satellites found</h3>
            <p className="text-sm text-muted-foreground">Try adjusting your search or filter criteria</p>
          </div>
        )}

        {/* Summary Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-border">
          <div className="text-center">
            <div className="text-2xl font-bold text-card-foreground">{filteredSatellites.length}</div>
            <div className="text-sm text-muted-foreground">Total Objects</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-card-foreground">
              {filteredSatellites.filter((s) => s.object_type !== "DEBRIS").length}
            </div>
            <div className="text-sm text-muted-foreground">Active Satellites</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-card-foreground">
              {filteredSatellites.filter((s) => s.object_type === "DEBRIS").length}
            </div>
            <div className="text-sm text-muted-foreground">Debris Objects</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-card-foreground">
              {filteredSatellites.filter((s) => {
                const risk = getMockRiskLevel(s)
                return risk === "high" || risk === "critical"
              }).length}
            </div>
            <div className="text-sm text-muted-foreground">High Risk</div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
