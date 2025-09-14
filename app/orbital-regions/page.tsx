"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Satellite, Globe, Orbit, Radar, Settings, Info } from "lucide-react"

const orbitalRegions = [
  {
    id: "leo",
    name: "LEO (Low Earth Orbit)",
    altitude: "160 – 2,000 km",
    color: "bg-blue-500",
    trackableObjects: ">22,000",
    mediumObjects: "~900,000",
    smallObjects: "~128 million",
    description: "Most crowded region with satellites, rocket stages, and collision fragments",
    riskLevel: "High",
    icon: Satellite,
    debrisTypes: [
      "Dead satellites & rocket stages (>1 m)",
      "Fragments (10 cm – 1 m)",
      "Paint flakes, bolts, chips (mm – cm)",
    ],
  },
  {
    id: "meo",
    name: "MEO (Medium Earth Orbit)",
    altitude: "2,000 – 35,786 km",
    color: "bg-green-500",
    trackableObjects: "Few hundred",
    mediumObjects: "Limited",
    smallObjects: "Minimal",
    description: "Navigation satellites region with moderate debris levels",
    riskLevel: "Medium",
    icon: Globe,
    debrisTypes: ["Intact satellites", "Some breakup fragments", "Debris usually >10 cm"],
  },
  {
    id: "geo",
    name: "GEO (Geostationary Orbit)",
    altitude: "~35,786 km",
    color: "bg-purple-500",
    trackableObjects: "Few hundred",
    mediumObjects: "Limited",
    smallObjects: "Very few",
    description: "High-value orbit with controlled disposal protocols",
    riskLevel: "Low",
    icon: Orbit,
    debrisTypes: ["Defunct satellites (2–5 m)", "Upper stages", "Few fragments"],
  },
  {
    id: "heo",
    name: "HEO (Highly Elliptical Orbits)",
    altitude: ">35,786 km, elliptical",
    color: "bg-orange-500",
    trackableObjects: "Few hundred",
    mediumObjects: "Limited",
    smallObjects: "Minimal",
    description: "Communication satellites with extended orbital periods",
    riskLevel: "Low",
    icon: Radar,
    debrisTypes: ["Large intact satellites", "Upper stages", "Some fragments"],
  },
  {
    id: "graveyard",
    name: "Graveyard Orbits",
    altitude: "~300 km above GEO",
    color: "bg-gray-500",
    trackableObjects: "Hundreds",
    mediumObjects: "Controlled",
    smallObjects: "Minimal",
    description: "Controlled disposal zone for end-of-life satellites",
    riskLevel: "Very Low",
    icon: Settings,
    debrisTypes: ["Entire satellites (>1 m)", "Upper stages", "Controlled disposal objects"],
  },
]

export default function OrbitalRegionsPage() {
  const [selectedRegion, setSelectedRegion] = useState("leo")
  const [viewMode, setViewMode] = useState("3d")

  const currentRegion = orbitalRegions.find((region) => region.id === selectedRegion)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">3D Orbital Regions Model</h1>
          <p className="text-slate-300 text-lg max-w-3xl mx-auto">
            Explore different orbital regions and their space debris characteristics. Select a region to view detailed
            information and 3D visualization.
          </p>
        </div>

        {/* View Mode Toggle */}
        <div className="flex justify-center mb-6">
          <div className="bg-slate-800/50 p-1 rounded-lg">
            <Button
              variant={viewMode === "3d" ? "default" : "ghost"}
              onClick={() => setViewMode("3d")}
              className="mr-1"
            >
              3D Model
            </Button>
            <Button variant={viewMode === "data" ? "default" : "ghost"} onClick={() => setViewMode("data")}>
              Data View
            </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Region Selection Sidebar */}
          <div className="lg:col-span-1">
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Orbit className="h-5 w-5" />
                  Orbital Regions
                </CardTitle>
                <CardDescription className="text-slate-400">Select a region to explore</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                {orbitalRegions.map((region) => {
                  const IconComponent = region.icon
                  return (
                    <Button
                      key={region.id}
                      variant={selectedRegion === region.id ? "default" : "ghost"}
                      className="w-full justify-start text-left h-auto p-3"
                      onClick={() => setSelectedRegion(region.id)}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-3 h-3 rounded-full ${region.color}`} />
                        <IconComponent className="h-4 w-4" />
                        <div>
                          <div className="font-medium text-sm">{region.name}</div>
                          <div className="text-xs text-slate-400">{region.altitude}</div>
                        </div>
                      </div>
                    </Button>
                  )
                })}
              </CardContent>
            </Card>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-3">
            {viewMode === "3d" ? (
              /* 3D Visualization */
              <Card className="bg-slate-800/50 border-slate-700 h-[600px]">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Globe className="h-5 w-5" />
                    3D Orbital Model - {currentRegion?.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="h-full">
                  <div className="relative h-full bg-gradient-to-br from-slate-900 to-blue-900 rounded-lg overflow-hidden">
                    {/* 3D Earth Model Placeholder */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="relative">
                        {/* Earth */}
                        <div className="w-32 h-32 bg-gradient-to-br from-blue-400 to-green-400 rounded-full shadow-2xl animate-spin-slow">
                          <div className="absolute inset-2 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full opacity-80" />
                        </div>

                        {/* Orbital Rings */}
                        {orbitalRegions.map((region, index) => (
                          <div
                            key={region.id}
                            className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 border-2 rounded-full ${
                              selectedRegion === region.id ? "border-white" : "border-slate-600"
                            } ${selectedRegion === region.id ? "opacity-100" : "opacity-40"}`}
                            style={{
                              width: `${200 + index * 40}px`,
                              height: `${200 + index * 40}px`,
                              borderStyle: region.id === "heo" ? "dashed" : "solid",
                            }}
                          >
                            {/* Debris Objects */}
                            {selectedRegion === region.id && (
                              <>
                                <div
                                  className={`absolute w-2 h-2 ${region.color} rounded-full top-0 left-1/2 transform -translate-x-1/2 animate-pulse`}
                                />
                                <div
                                  className={`absolute w-1 h-1 ${region.color} rounded-full top-1/4 right-0 animate-pulse`}
                                />
                                <div
                                  className={`absolute w-1.5 h-1.5 ${region.color} rounded-full bottom-1/4 left-0 animate-pulse`}
                                />
                              </>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Controls */}
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="bg-slate-800/80 backdrop-blur-sm rounded-lg p-4">
                        <div className="flex items-center justify-between text-white text-sm">
                          <span>Viewing: {currentRegion?.name}</span>
                          <Badge variant="outline" className={`${currentRegion?.color} text-white border-white`}>
                            Risk: {currentRegion?.riskLevel}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ) : (
              /* Data View */
              <div className="space-y-6">
                {/* Region Details */}
                <Card className="bg-slate-800/50 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center gap-2">
                      <Info className="h-5 w-5" />
                      {currentRegion?.name} Details
                    </CardTitle>
                    <CardDescription className="text-slate-400">{currentRegion?.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <label className="text-sm font-medium text-slate-300">Altitude Range</label>
                          <p className="text-white text-lg">{currentRegion?.altitude}</p>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-slate-300">Risk Level</label>
                          <Badge variant="outline" className={`${currentRegion?.color} text-white border-white mt-1`}>
                            {currentRegion?.riskLevel}
                          </Badge>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <label className="text-sm font-medium text-slate-300">Trackable Objects (&gt;10cm)</label>
                          <p className="text-white text-lg">{currentRegion?.trackableObjects}</p>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-slate-300">Medium Objects (1-10cm)</label>
                          <p className="text-white text-lg">{currentRegion?.mediumObjects}</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Debris Types */}
                <Card className="bg-slate-800/50 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-white">Debris Classification</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {currentRegion?.debrisTypes.map((type, index) => (
                        <div key={index} className="flex items-center gap-3 p-3 bg-slate-700/30 rounded-lg">
                          <div className={`w-2 h-2 rounded-full ${currentRegion.color}`} />
                          <span className="text-slate-200">{type}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Statistics */}
                <Card className="bg-slate-800/50 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-white">Object Distribution</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-slate-300">Large Objects (&gt;1m)</span>
                        <span className="text-white">High</span>
                      </div>
                      <Progress
                        value={selectedRegion === "leo" ? 85 : selectedRegion === "meo" ? 45 : 25}
                        className="h-2"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-slate-300">Medium Objects (10cm-1m)</span>
                        <span className="text-white">Medium</span>
                      </div>
                      <Progress
                        value={selectedRegion === "leo" ? 95 : selectedRegion === "meo" ? 35 : 15}
                        className="h-2"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-slate-300">Small Objects (&lt;10cm)</span>
                        <span className="text-white">Variable</span>
                      </div>
                      <Progress
                        value={selectedRegion === "leo" ? 100 : selectedRegion === "meo" ? 20 : 5}
                        className="h-2"
                      />
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
