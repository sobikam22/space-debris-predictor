"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Play, Pause, RotateCcw, Settings, Globe, Satellite } from "lucide-react"

export function TrackingControls() {
  const [isPlaying, setIsPlaying] = useState(true)
  const [timeSpeed, setTimeSpeed] = useState([1])
  const [viewMode, setViewMode] = useState("3d")
  const [showOrbits, setShowOrbits] = useState(true)
  const [showDebris, setShowDebris] = useState(true)
  const [showLabels, setShowLabels] = useState(false)

  return (
    <Card className="bg-card border-border">
      <CardContent className="p-4">
        <div className="flex flex-wrap items-center gap-4">
          {/* Playback Controls */}
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" onClick={() => setIsPlaying(!isPlaying)}>
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {isPlaying ? "Pause" : "Play"}
            </Button>
            <Button variant="outline" size="sm">
              <RotateCcw className="h-4 w-4" />
              Reset
            </Button>
          </div>

          {/* Time Speed Control */}
          <div className="flex items-center space-x-3 min-w-48">
            <Label className="text-sm text-muted-foreground">Speed:</Label>
            <Slider value={timeSpeed} onValueChange={setTimeSpeed} max={10} min={0.1} step={0.1} className="flex-1" />
            <span className="text-sm text-muted-foreground w-8">{timeSpeed[0]}x</span>
          </div>

          {/* View Mode */}
          <div className="flex items-center space-x-2">
            <Label className="text-sm text-muted-foreground">View:</Label>
            <Select value={viewMode} onValueChange={setViewMode}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="3d">
                  <div className="flex items-center">
                    <Globe className="mr-2 h-4 w-4" />
                    3D Globe
                  </div>
                </SelectItem>
                <SelectItem value="map">
                  <div className="flex items-center">
                    <Satellite className="mr-2 h-4 w-4" />
                    Ground Track
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Display Options */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Switch id="show-orbits" checked={showOrbits} onCheckedChange={setShowOrbits} />
              <Label htmlFor="show-orbits" className="text-sm text-muted-foreground">
                Orbits
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Switch id="show-debris" checked={showDebris} onCheckedChange={setShowDebris} />
              <Label htmlFor="show-debris" className="text-sm text-muted-foreground">
                Debris
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Switch id="show-labels" checked={showLabels} onCheckedChange={setShowLabels} />
              <Label htmlFor="show-labels" className="text-sm text-muted-foreground">
                Labels
              </Label>
            </div>
          </div>

          {/* Settings */}
          <Button variant="outline" size="sm">
            <Settings className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
