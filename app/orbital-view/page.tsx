"use client"

import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Satellite, ArrowLeft, Play, Pause, RotateCcw, Zap, AlertTriangle, Info } from "lucide-react"

export default function OrbitalViewPage() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [timeSpeed, setTimeSpeed] = useState([1])
  const [showDebris, setShowDebris] = useState(true)
  const [showSatellites, setShowSatellites] = useState(true)
  const [selectedObject, setSelectedObject] = useState<string | null>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  // Mock 3D visualization with canvas
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas size
    canvas.width = canvas.offsetWidth
    canvas.height = canvas.offsetHeight

    let animationId: number
    let rotation = 0

    const animate = () => {
      if (!ctx || !canvas) return

      // Clear canvas
      ctx.fillStyle = "#0a0a0a"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      const centerX = canvas.width / 2
      const centerY = canvas.height / 2
      const earthRadius = 80

      // Draw Earth
      ctx.beginPath()
      ctx.arc(centerX, centerY, earthRadius, 0, 2 * Math.PI)
      ctx.fillStyle = "#3b82f6"
      ctx.fill()

      // Earth surface details
      ctx.beginPath()
      ctx.arc(centerX, centerY, earthRadius, 0, 2 * Math.PI)
      ctx.strokeStyle = "#1e40af"
      ctx.lineWidth = 2
      ctx.stroke()

      // Draw orbital paths
      const orbits = [120, 160, 200, 240]
      orbits.forEach((radius, index) => {
        ctx.beginPath()
        ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI)
        ctx.strokeStyle = `rgba(59, 130, 246, ${0.3 - index * 0.05})`
        ctx.lineWidth = 1
        ctx.stroke()
      })

      // Draw satellites
      if (showSatellites) {
        const satellites = [
          { name: "ISS", radius: 120, angle: rotation * 0.8, color: "#10b981" },
          { name: "Hubble", radius: 160, angle: rotation * 0.6, color: "#f59e0b" },
          { name: "GPS-1", radius: 200, angle: rotation * 0.4, color: "#8b5cf6" },
          { name: "Starlink-1", radius: 140, angle: rotation * 1.2, color: "#06b6d4" },
        ]

        satellites.forEach((sat) => {
          const x = centerX + Math.cos(sat.angle) * sat.radius
          const y = centerY + Math.sin(sat.angle) * sat.radius

          ctx.beginPath()
          ctx.arc(x, y, 4, 0, 2 * Math.PI)
          ctx.fillStyle = sat.color
          ctx.fill()

          // Satellite trail
          ctx.beginPath()
          ctx.arc(x, y, 8, 0, 2 * Math.PI)
          ctx.strokeStyle = sat.color + "40"
          ctx.lineWidth = 1
          ctx.stroke()
        })
      }

      // Draw debris
      if (showDebris) {
        const debrisCount = 50
        for (let i = 0; i < debrisCount; i++) {
          const angle = (rotation * 2 + i * 0.5) % (2 * Math.PI)
          const radius = 130 + (i % 3) * 30 + Math.sin(rotation + i) * 10
          const x = centerX + Math.cos(angle) * radius
          const y = centerY + Math.sin(angle) * radius

          ctx.beginPath()
          ctx.arc(x, y, 1, 0, 2 * Math.PI)
          ctx.fillStyle = "#ef4444"
          ctx.fill()
        }
      }

      if (isPlaying) {
        rotation += 0.01 * timeSpeed[0]
      }

      animationId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId)
      }
    }
  }, [isPlaying, timeSpeed, showDebris, showSatellites])

  const mockSatellites = [
    { id: "iss", name: "International Space Station", altitude: 408, risk: "Low", status: "Active" },
    { id: "hubble", name: "Hubble Space Telescope", altitude: 547, risk: "Medium", status: "Active" },
    { id: "gps1", name: "GPS Block III-1", altitude: 20200, risk: "Low", status: "Active" },
    { id: "starlink1", name: "Starlink-1007", altitude: 550, risk: "High", status: "Active" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-card to-background">
      {/* Navigation */}
      <nav className="border-b border-border/40 backdrop-blur-sm bg-background/80">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Satellite className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold text-foreground">SpaceGuard AI</span>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" asChild>
              <Link href="/predictor">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Predictor
              </Link>
            </Button>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-4">3D Orbital Visualization</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Real-time 3D view of satellites, space debris, and collision risks in Earth's orbit.
            </p>
          </div>

          <div className="grid lg:grid-cols-4 gap-6">
            {/* 3D Visualization */}
            <div className="lg:col-span-3">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Live Orbital View</CardTitle>
                      <CardDescription>Interactive 3D model of Earth's orbital environment</CardDescription>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm" onClick={() => setIsPlaying(!isPlaying)}>
                        {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setIsPlaying(false)
                          // Reset rotation would go here
                        }}
                      >
                        <RotateCcw className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="relative bg-black rounded-lg overflow-hidden">
                    <canvas
                      ref={canvasRef}
                      className="w-full h-[500px] cursor-grab active:cursor-grabbing"
                      style={{ background: "radial-gradient(circle, #1e1e2e 0%, #0a0a0a 100%)" }}
                    />

                    {/* Overlay Controls */}
                    <div className="absolute top-4 left-4 space-y-2">
                      <Badge variant="secondary">
                        <Zap className="h-3 w-3 mr-1" />
                        Live Data
                      </Badge>
                      <div className="text-xs text-white bg-black/50 px-2 py-1 rounded">Speed: {timeSpeed[0]}x</div>
                    </div>

                    {/* Legend */}
                    <div className="absolute bottom-4 left-4 bg-black/70 p-3 rounded-lg text-white text-xs space-y-1">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                        <span>Earth</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <span>Active Satellites</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                        <span>Space Debris</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Controls & Info Panel */}
            <div className="space-y-6">
              {/* Simulation Controls */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Controls</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>Time Speed: {timeSpeed[0]}x</Label>
                    <Slider value={timeSpeed} onValueChange={setTimeSpeed} max={10} min={0.1} step={0.1} />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label htmlFor="show-satellites">Show Satellites</Label>
                    <Switch id="show-satellites" checked={showSatellites} onCheckedChange={setShowSatellites} />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label htmlFor="show-debris">Show Debris</Label>
                    <Switch id="show-debris" checked={showDebris} onCheckedChange={setShowDebris} />
                  </div>
                </CardContent>
              </Card>

              {/* Tracked Objects */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Tracked Objects</CardTitle>
                  <CardDescription>Click to focus on object</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {mockSatellites.map((sat) => (
                      <div
                        key={sat.id}
                        className={`p-2 rounded border cursor-pointer transition-colors ${
                          selectedObject === sat.id
                            ? "border-primary bg-primary/10"
                            : "border-border hover:border-primary/50"
                        }`}
                        onClick={() => setSelectedObject(sat.id)}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-sm">{sat.name}</p>
                            <p className="text-xs text-muted-foreground">{sat.altitude} km</p>
                          </div>
                          <Badge
                            variant={
                              sat.risk === "High" ? "destructive" : sat.risk === "Medium" ? "secondary" : "outline"
                            }
                            className="text-xs"
                          >
                            {sat.risk}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Current Alerts */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-yellow-500" />
                    Active Alerts
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="p-2 bg-yellow-500/10 border border-yellow-500/20 rounded">
                      <div className="flex items-start gap-2">
                        <AlertTriangle className="h-4 w-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-sm font-medium">Conjunction Warning</p>
                          <p className="text-xs text-muted-foreground">Starlink-1007 approaching debris field</p>
                        </div>
                      </div>
                    </div>

                    <div className="p-2 bg-blue-500/10 border border-blue-500/20 rounded">
                      <div className="flex items-start gap-2">
                        <Info className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-sm font-medium">Solar Activity</p>
                          <p className="text-xs text-muted-foreground">Increased atmospheric drag expected</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
