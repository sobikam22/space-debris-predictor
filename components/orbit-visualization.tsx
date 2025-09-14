"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Globe, Satellite, AlertTriangle } from "lucide-react"

export function OrbitVisualization() {
  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-card-foreground flex items-center">
          <Globe className="mr-2 h-5 w-5" />
          Orbital Overview
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative h-64 bg-gradient-to-b from-blue-900 to-black rounded-lg overflow-hidden">
          {/* Earth representation */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 w-24 h-24 bg-blue-500 rounded-full border-2 border-blue-300">
            <div className="absolute inset-2 bg-green-400 rounded-full opacity-60"></div>
          </div>

          {/* Orbital paths */}
          <svg className="absolute inset-0 w-full h-full">
            <ellipse
              cx="50%"
              cy="85%"
              rx="60"
              ry="20"
              fill="none"
              stroke="rgba(59, 130, 246, 0.3)"
              strokeWidth="1"
              strokeDasharray="2,2"
            />
            <ellipse
              cx="50%"
              cy="85%"
              rx="80"
              ry="30"
              fill="none"
              stroke="rgba(59, 130, 246, 0.3)"
              strokeWidth="1"
              strokeDasharray="2,2"
            />
            <ellipse
              cx="50%"
              cy="85%"
              rx="100"
              ry="40"
              fill="none"
              stroke="rgba(59, 130, 246, 0.3)"
              strokeWidth="1"
              strokeDasharray="2,2"
            />
          </svg>

          {/* Satellites and debris */}
          <div className="absolute top-8 left-16 w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <div className="absolute top-12 right-20 w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
          <div className="absolute top-20 left-32 w-1 h-1 bg-red-400 rounded-full animate-pulse"></div>
          <div className="absolute bottom-16 right-16 w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <div className="absolute bottom-20 left-20 w-1 h-1 bg-red-400 rounded-full animate-pulse"></div>

          {/* Legend */}
          <div className="absolute top-4 right-4 space-y-2">
            <div className="flex items-center space-x-2 text-xs text-white">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span>Active Satellites</span>
            </div>
            <div className="flex items-center space-x-2 text-xs text-white">
              <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
              <span>Tracked Debris</span>
            </div>
            <div className="flex items-center space-x-2 text-xs text-white">
              <div className="w-1 h-1 bg-red-400 rounded-full"></div>
              <span>High Risk Objects</span>
            </div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-4 text-center">
          <div className="space-y-1">
            <div className="flex items-center justify-center">
              <Satellite className="h-4 w-4 text-green-500 mr-1" />
              <span className="text-sm font-medium text-card-foreground">LEO</span>
            </div>
            <p className="text-xs text-muted-foreground">2,847 objects</p>
          </div>
          <div className="space-y-1">
            <div className="flex items-center justify-center">
              <Satellite className="h-4 w-4 text-blue-500 mr-1" />
              <span className="text-sm font-medium text-card-foreground">MEO</span>
            </div>
            <p className="text-xs text-muted-foreground">1,234 objects</p>
          </div>
          <div className="space-y-1">
            <div className="flex items-center justify-center">
              <AlertTriangle className="h-4 w-4 text-red-500 mr-1" />
              <span className="text-sm font-medium text-card-foreground">GEO</span>
            </div>
            <p className="text-xs text-muted-foreground">567 objects</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
