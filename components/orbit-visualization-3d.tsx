"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Globe, Play, Pause, RotateCcw, Zap } from "lucide-react"

export function OrbitVisualization3D() {
  const [isPlaying, setIsPlaying] = useState(true)
  const [currentTime, setCurrentTime] = useState(new Date())
  const [selectedSatellite, setSelectedSatellite] = useState<string | null>(null)

  useEffect(() => {
    if (!isPlaying) return

    const interval = setInterval(() => {
      setCurrentTime(new Date(Date.now() + Math.random() * 60000))
    }, 1000)

    return () => clearInterval(interval)
  }, [isPlaying])

  const satellites = [
    { id: "ISS", name: "International Space Station", type: "station", color: "#22c55e", x: 45, y: 30 },
    { id: "HST", name: "Hubble Space Telescope", type: "telescope", color: "#3b82f6", x: 65, y: 45 },
    { id: "SL1", name: "Starlink-4829", type: "communication", color: "#f59e0b", x: 25, y: 60 },
    { id: "SL2", name: "Starlink-4830", type: "communication", color: "#f59e0b", x: 75, y: 25 },
    { id: "DB1", name: "Cosmos-2251 Fragment", type: "debris", color: "#ef4444", x: 55, y: 70 },
    { id: "DB2", name: "Fengyun-1C Fragment", type: "debris", color: "#ef4444", x: 35, y: 15 },
  ]

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-card-foreground flex items-center">
            <Globe className="mr-2 h-5 w-5" />
            3D Orbital View
          </CardTitle>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" onClick={() => setIsPlaying(!isPlaying)}>
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </Button>
            <Button variant="outline" size="sm" onClick={() => setCurrentTime(new Date())}>
              <RotateCcw className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* 3D Visualization Area */}
          <div className="relative h-80 bg-gradient-to-b from-indigo-900 via-purple-900 to-black rounded-lg overflow-hidden">
            {/* Earth */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 w-32 h-32 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full border-4 border-blue-300 shadow-2xl">
              {/* Continents */}
              <div className="absolute inset-4 bg-green-400 rounded-full opacity-70 clip-path-continent"></div>
              <div className="absolute top-2 right-2 w-6 h-6 bg-green-400 rounded-full opacity-60"></div>
              <div className="absolute bottom-3 left-3 w-4 h-4 bg-green-400 rounded-full opacity-60"></div>
            </div>

            {/* Orbital Paths */}
            <svg className="absolute inset-0 w-full h-full">
              {/* LEO Orbit */}
              <ellipse
                cx="50%"
                cy="75%"
                rx="80"
                ry="25"
                fill="none"
                stroke="rgba(59, 130, 246, 0.3)"
                strokeWidth="1"
                strokeDasharray="3,3"
              />
              {/* MEO Orbit */}
              <ellipse
                cx="50%"
                cy="75%"
                rx="110"
                ry="35"
                fill="none"
                stroke="rgba(59, 130, 246, 0.2)"
                strokeWidth="1"
                strokeDasharray="3,3"
              />
              {/* GEO Orbit */}
              <ellipse
                cx="50%"
                cy="75%"
                rx="140"
                ry="45"
                fill="none"
                stroke="rgba(59, 130, 246, 0.1)"
                strokeWidth="1"
                strokeDasharray="3,3"
              />
            </svg>

            {/* Satellites */}
            {satellites.map((satellite) => (
              <div
                key={satellite.id}
                className={`absolute w-3 h-3 rounded-full cursor-pointer transition-all duration-300 ${
                  selectedSatellite === satellite.id ? "scale-150 ring-2 ring-white" : ""
                }`}
                style={{
                  backgroundColor: satellite.color,
                  left: `${satellite.x + Math.sin(Date.now() / 1000 + satellites.indexOf(satellite)) * 5}%`,
                  top: `${satellite.y + Math.cos(Date.now() / 1000 + satellites.indexOf(satellite)) * 3}%`,
                  boxShadow: `0 0 10px ${satellite.color}`,
                }}
                onClick={() => setSelectedSatellite(satellite.id)}
              >
                {satellite.type === "debris" && (
                  <div className="absolute inset-0 animate-ping bg-red-400 rounded-full opacity-75"></div>
                )}
              </div>
            ))}

            {/* Stars */}
            <div className="absolute inset-0">
              {Array.from({ length: 50 }).map((_, i) => (
                <div
                  key={i}
                  className="absolute w-1 h-1 bg-white rounded-full opacity-60 animate-pulse"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 60}%`,
                    animationDelay: `${Math.random() * 3}s`,
                  }}
                ></div>
              ))}
            </div>

            {/* Time Display */}
            <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-sm rounded-lg p-2">
              <div className="text-white text-sm font-mono">
                {currentTime.toISOString().replace("T", " ").slice(0, 19)} UTC
              </div>
            </div>

            {/* Speed Indicator */}
            <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm rounded-lg p-2">
              <div className="flex items-center text-white text-sm">
                <Zap className="w-4 h-4 mr-1" />
                {isPlaying ? "Real-time" : "Paused"}
              </div>
            </div>
          </div>

          {/* Legend */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <h4 className="text-sm font-medium text-card-foreground">Object Types</h4>
              <div className="space-y-1">
                <div className="flex items-center space-x-2 text-xs">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-muted-foreground">Space Stations</span>
                </div>
                <div className="flex items-center space-x-2 text-xs">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="text-muted-foreground">Scientific Satellites</span>
                </div>
                <div className="flex items-center space-x-2 text-xs">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <span className="text-muted-foreground">Communication Sats</span>
                </div>
                <div className="flex items-center space-x-2 text-xs">
                  <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                  <span className="text-muted-foreground">Debris Objects</span>
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <h4 className="text-sm font-medium text-card-foreground">Orbital Regions</h4>
              <div className="space-y-1">
                <div className="flex items-center space-x-2 text-xs">
                  <div className="w-4 h-1 bg-blue-400 opacity-60"></div>
                  <span className="text-muted-foreground">LEO (160-2000 km)</span>
                </div>
                <div className="flex items-center space-x-2 text-xs">
                  <div className="w-4 h-1 bg-blue-400 opacity-40"></div>
                  <span className="text-muted-foreground">MEO (2000-35786 km)</span>
                </div>
                <div className="flex items-center space-x-2 text-xs">
                  <div className="w-4 h-1 bg-blue-400 opacity-20"></div>
                  <span className="text-muted-foreground">GEO (35786 km)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Selected Satellite Info */}
          {selectedSatellite && (
            <div className="p-3 bg-muted rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-card-foreground">
                    {satellites.find((s) => s.id === selectedSatellite)?.name}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Type: {satellites.find((s) => s.id === selectedSatellite)?.type}
                  </p>
                </div>
                <Badge variant="outline">Tracking</Badge>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
