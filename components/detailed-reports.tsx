"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { FileText, Download, Search, Filter, Calendar, AlertTriangle, CheckCircle } from "lucide-react"

interface Report {
  id: string
  title: string
  type: "conjunction" | "assessment" | "trend" | "incident"
  date: string
  status: "completed" | "pending" | "critical"
  riskLevel: "low" | "medium" | "high" | "critical"
  objects: string[]
  summary: string
}

export function DetailedReports() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState("all")
  const [filterStatus, setFilterStatus] = useState("all")

  const reports: Report[] = [
    {
      id: "RPT-2024-001",
      title: "ISS Conjunction Analysis - Starlink Debris",
      type: "conjunction",
      date: "2024-01-15",
      status: "critical",
      riskLevel: "high",
      objects: ["ISS (25544)", "Starlink-4829 Debris"],
      summary: "High-probability conjunction event requiring immediate attention and potential maneuver planning.",
    },
    {
      id: "RPT-2024-002",
      title: "Weekly Risk Assessment - LEO Environment",
      type: "assessment",
      date: "2024-01-14",
      status: "completed",
      riskLevel: "medium",
      objects: ["All LEO Objects"],
      summary: "Comprehensive weekly analysis of Low Earth Orbit debris environment and risk trends.",
    },
    {
      id: "RPT-2024-003",
      title: "Cosmos-2251 Fragment Tracking Update",
      type: "trend",
      date: "2024-01-13",
      status: "completed",
      riskLevel: "low",
      objects: ["Cosmos-2251 Fragments (847)"],
      summary: "Updated orbital parameters and risk assessment for tracked Cosmos-2251 collision fragments.",
    },
    {
      id: "RPT-2024-004",
      title: "OneWeb Constellation Risk Analysis",
      type: "assessment",
      date: "2024-01-12",
      status: "pending",
      riskLevel: "medium",
      objects: ["OneWeb Constellation (648 sats)"],
      summary: "Ongoing analysis of collision risks within the OneWeb satellite constellation.",
    },
    {
      id: "RPT-2024-005",
      title: "Near-Miss Event Investigation",
      type: "incident",
      date: "2024-01-11",
      status: "completed",
      riskLevel: "critical",
      objects: ["Sentinel-1A", "Unknown Debris"],
      summary: "Post-event analysis of close approach between Sentinel-1A and untracked debris object.",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "critical":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
      case "pending":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
      case "completed":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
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

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "critical":
        return <AlertTriangle className="w-3 h-3" />
      case "completed":
        return <CheckCircle className="w-3 h-3" />
      default:
        return null
    }
  }

  const filteredReports = reports.filter((report) => {
    const matchesSearch =
      report.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.objects.some((obj) => obj.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesType = filterType === "all" || report.type === filterType
    const matchesStatus = filterStatus === "all" || report.status === filterStatus
    return matchesSearch && matchesType && matchesStatus
  })

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-card-foreground flex items-center">
            <FileText className="mr-2 h-5 w-5" />
            Detailed Analysis Reports
          </CardTitle>
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export All
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search reports or objects..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="w-40">
              <Filter className="mr-2 h-4 w-4" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="conjunction">Conjunction</SelectItem>
              <SelectItem value="assessment">Assessment</SelectItem>
              <SelectItem value="trend">Trend Analysis</SelectItem>
              <SelectItem value="incident">Incident</SelectItem>
            </SelectContent>
          </Select>
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="critical">Critical</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Reports List */}
        <div className="space-y-4">
          {filteredReports.map((report) => (
            <div key={report.id} className="border border-border rounded-lg p-4 space-y-3">
              <div className="flex items-start justify-between">
                <div className="space-y-2 flex-1">
                  <div className="flex items-center space-x-3">
                    <h3 className="font-semibold text-card-foreground">{report.title}</h3>
                    <Badge className={getStatusColor(report.status)}>
                      {getStatusIcon(report.status)}
                      <span className="ml-1 capitalize">{report.status}</span>
                    </Badge>
                    <Badge className={getRiskColor(report.riskLevel)}>
                      {report.riskLevel.charAt(0).toUpperCase() + report.riskLevel.slice(1)} Risk
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{report.summary}</p>
                  <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                    <div className="flex items-center">
                      <Calendar className="mr-1 h-3 w-3" />
                      {new Date(report.date).toLocaleDateString()}
                    </div>
                    <div>ID: {report.id}</div>
                    <div>Objects: {report.objects.join(", ")}</div>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm">
                    View
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredReports.length === 0 && (
          <div className="text-center py-8">
            <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-semibold text-card-foreground">No reports found</h3>
            <p className="text-sm text-muted-foreground">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
