"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Loader2, Play, RotateCcw, AlertTriangle, CheckCircle } from "lucide-react"
import { spaceTrackAPI, type Satellite, type RiskAnalysisResponse } from "@/lib/api"

interface PredictionFormData {
  primaryObject: string
  secondaryObject: string
  timeHorizon: number[]
  altitude: string
  inclination: string
  eccentricity: string
  raan: string
  argPerigee: string
  trueAnomaly: string
  objectType: string
  massEstimate: string
  crossSection: string
  advancedMode: boolean
  atmosphericDrag: boolean
  solarRadiation: boolean
  gravitationalPerturbations: boolean
}

export function PredictionForm() {
  const [formData, setFormData] = useState<PredictionFormData>({
    primaryObject: "",
    secondaryObject: "",
    timeHorizon: [72],
    altitude: "",
    inclination: "",
    eccentricity: "",
    raan: "",
    argPerigee: "",
    trueAnomaly: "",
    objectType: "",
    massEstimate: "",
    crossSection: "",
    advancedMode: false,
    atmosphericDrag: true,
    solarRadiation: true,
    gravitationalPerturbations: true,
  })

  const [isLoading, setIsLoading] = useState(false)
  const [satellites, setSatellites] = useState<Satellite[]>([])
  const [analysisResult, setAnalysisResult] = useState<RiskAnalysisResponse | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isLoadingSatellites, setIsLoadingSatellites] = useState(false)

  // Load satellites on component mount
  useEffect(() => {
    loadSatellites()
  }, [])

  const loadSatellites = async () => {
    setIsLoadingSatellites(true)
    try {
      const response = await spaceTrackAPI.getSatellites()
      setSatellites(response.satellites)
    } catch (err) {
      console.error('Failed to load satellites:', err)
      setError('Failed to load satellite catalog')
    } finally {
      setIsLoadingSatellites(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)
    setAnalysisResult(null)

    try {
      const result = await spaceTrackAPI.performRiskAnalysis({
        primary_object: formData.primaryObject,
        secondary_object: formData.secondaryObject || undefined,
        time_horizon: formData.timeHorizon[0]
      })
      
      setAnalysisResult(result)
      
      // Trigger results update for other components
      window.dispatchEvent(new CustomEvent("predictionComplete", { detail: result }))
    } catch (err) {
      console.error('Risk analysis failed:', err)
      setError(err instanceof Error ? err.message : 'Failed to perform risk analysis')
    } finally {
      setIsLoading(false)
    }
  }

  const handleReset = () => {
    setFormData({
      primaryObject: "",
      secondaryObject: "",
      timeHorizon: [72],
      altitude: "",
      inclination: "",
      eccentricity: "",
      raan: "",
      argPerigee: "",
      trueAnomaly: "",
      objectType: "",
      massEstimate: "",
      crossSection: "",
      advancedMode: false,
      atmosphericDrag: true,
      solarRadiation: true,
      gravitationalPerturbations: true,
    })
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Object Selection */}
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="primaryObject">Primary Object</Label>
            <Select
              value={formData.primaryObject}
              onValueChange={(value) => setFormData({ ...formData, primaryObject: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select satellite or enter NORAD ID" />
              </SelectTrigger>
              <SelectContent>
                {isLoadingSatellites ? (
                  <SelectItem value="" disabled>Loading satellites...</SelectItem>
                ) : (
                  satellites.map((sat) => (
                    <SelectItem key={sat.norad_id} value={sat.norad_id}>
                      {sat.name} (NORAD: {sat.norad_id})
                    </SelectItem>
                  ))
                )}
              </SelectContent>
            </Select>
            <Input
              id="primaryObject"
              placeholder="Or enter NORAD ID manually (e.g., 25544)"
              value={formData.primaryObject}
              onChange={(e) => setFormData({ ...formData, primaryObject: e.target.value })}
              className="mt-2"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="secondaryObject">Secondary Object (Optional)</Label>
            <Select
              value={formData.secondaryObject}
              onValueChange={(value) => setFormData({ ...formData, secondaryObject: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select secondary object or enter NORAD ID" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">None</SelectItem>
                {satellites.map((sat) => (
                  <SelectItem key={sat.norad_id} value={sat.norad_id}>
                    {sat.name} (NORAD: {sat.norad_id})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Input
              id="secondaryObject"
              placeholder="Or enter NORAD ID manually (e.g., 34454)"
              value={formData.secondaryObject}
              onChange={(e) => setFormData({ ...formData, secondaryObject: e.target.value })}
              className="mt-2"
            />
          </div>

        <div className="space-y-2">
          <Label htmlFor="objectType">Object Type</Label>
          <Select
            value={formData.objectType}
            onValueChange={(value) => setFormData({ ...formData, objectType: value })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select object type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="active-satellite">Active Satellite</SelectItem>
              <SelectItem value="inactive-satellite">Inactive Satellite</SelectItem>
              <SelectItem value="rocket-body">Rocket Body</SelectItem>
              <SelectItem value="debris-fragment">Debris Fragment</SelectItem>
              <SelectItem value="unknown">Unknown</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Time Horizon */}
      <div className="space-y-2">
        <Label>Prediction Time Horizon: {formData.timeHorizon[0]} hours</Label>
        <Slider
          value={formData.timeHorizon}
          onValueChange={(value) => setFormData({ ...formData, timeHorizon: value })}
          max={168}
          min={1}
          step={1}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>1 hour</span>
          <span>1 week (168 hours)</span>
        </div>
      </div>

      {/* Orbital Elements */}
      <Card className="bg-muted/50">
        <CardHeader>
          <CardTitle className="text-sm">Orbital Elements (Optional - Auto-fetched if NORAD ID provided)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="altitude">Altitude (km)</Label>
              <Input
                id="altitude"
                placeholder="408.0"
                value={formData.altitude}
                onChange={(e) => setFormData({ ...formData, altitude: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="inclination">Inclination (°)</Label>
              <Input
                id="inclination"
                placeholder="51.64"
                value={formData.inclination}
                onChange={(e) => setFormData({ ...formData, inclination: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="eccentricity">Eccentricity</Label>
              <Input
                id="eccentricity"
                placeholder="0.0001"
                value={formData.eccentricity}
                onChange={(e) => setFormData({ ...formData, eccentricity: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="raan">RAAN (°)</Label>
              <Input
                id="raan"
                placeholder="125.2"
                value={formData.raan}
                onChange={(e) => setFormData({ ...formData, raan: e.target.value })}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Advanced Options */}
      <div className="space-y-4">
        <div className="flex items-center space-x-2">
          <Switch
            id="advancedMode"
            checked={formData.advancedMode}
            onCheckedChange={(checked) => setFormData({ ...formData, advancedMode: checked })}
          />
          <Label htmlFor="advancedMode">Advanced Perturbation Models</Label>
        </div>

        {formData.advancedMode && (
          <Card className="bg-muted/50">
            <CardContent className="pt-6 space-y-4">
              <div className="flex items-center space-x-2">
                <Switch
                  id="atmosphericDrag"
                  checked={formData.atmosphericDrag}
                  onCheckedChange={(checked) => setFormData({ ...formData, atmosphericDrag: checked })}
                />
                <Label htmlFor="atmosphericDrag">Atmospheric Drag</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Switch
                  id="solarRadiation"
                  checked={formData.solarRadiation}
                  onCheckedChange={(checked) => setFormData({ ...formData, solarRadiation: checked })}
                />
                <Label htmlFor="solarRadiation">Solar Radiation Pressure</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Switch
                  id="gravitationalPerturbations"
                  checked={formData.gravitationalPerturbations}
                  onCheckedChange={(checked) => setFormData({ ...formData, gravitationalPerturbations: checked })}
                />
                <Label htmlFor="gravitationalPerturbations">Gravitational Perturbations</Label>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex space-x-4">
        <Button
          type="submit"
          className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
          disabled={isLoading || !formData.primaryObject}
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Generating Prediction...
            </>
          ) : (
            <>
              <Play className="mr-2 h-4 w-4" />
              Run AI Prediction
            </>
          )}
        </Button>
        <Button type="button" variant="outline" onClick={handleReset} disabled={isLoading}>
          <RotateCcw className="mr-2 h-4 w-4" />
          Reset
        </Button>
      </div>
    </form>

    {/* Error Display */}
    {error && (
      <Alert variant="destructive">
        <AlertTriangle className="h-4 w-4" />
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    )}

    {/* Analysis Results */}
    {analysisResult && (
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-card-foreground">Risk Analysis Results</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Overall Risk Score */}
          <div className="text-center p-6 bg-muted/50 rounded-lg">
            <div className="text-3xl font-bold text-primary mb-2">
              {analysisResult.risk_analysis.risk_percentage}%
            </div>
            <div className="text-sm text-muted-foreground mb-2">Collision Risk</div>
            <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
              analysisResult.risk_analysis.risk_level === 'low' ? 'bg-green-100 text-green-800' :
              analysisResult.risk_analysis.risk_level === 'medium' ? 'bg-yellow-100 text-yellow-800' :
              analysisResult.risk_analysis.risk_level === 'high' ? 'bg-orange-100 text-orange-800' :
              'bg-red-100 text-red-800'
            }`}>
              {analysisResult.risk_analysis.risk_level === 'low' && <CheckCircle className="h-3 w-3 mr-1" />}
              {analysisResult.risk_analysis.risk_level === 'critical' && <AlertTriangle className="h-3 w-3 mr-1" />}
              {analysisResult.risk_analysis.risk_level.toUpperCase()} RISK
            </div>
          </div>

          {/* Orbital Elements */}
          {analysisResult.primary_object.orbital_elements && (
            <div className="space-y-3">
              <h4 className="font-semibold text-card-foreground">Orbital Elements</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Altitude:</span>
                  <span className="ml-2 font-medium">{analysisResult.primary_object.orbital_elements.altitude.toFixed(2)} km</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Inclination:</span>
                  <span className="ml-2 font-medium">{analysisResult.primary_object.orbital_elements.inclination.toFixed(2)}°</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Eccentricity:</span>
                  <span className="ml-2 font-medium">{analysisResult.primary_object.orbital_elements.eccentricity.toFixed(6)}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">RAAN:</span>
                  <span className="ml-2 font-medium">{analysisResult.primary_object.orbital_elements.raan.toFixed(2)}°</span>
                </div>
              </div>
            </div>
          )}

          {/* Risk Factors */}
          <div className="space-y-3">
            <h4 className="font-semibold text-card-foreground">Risk Factors</h4>
            <div className="space-y-2">
              {Object.entries(analysisResult.risk_analysis.risk_factors).map(([factor, value]) => (
                <div key={factor} className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground capitalize">
                    {factor.replace('_', ' ')}
                  </span>
                  <div className="flex items-center space-x-2">
                    <div className="w-20 bg-muted rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full" 
                        style={{ width: `${value * 100}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium">{(value * 100).toFixed(0)}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recommendations */}
          <div className="space-y-3">
            <h4 className="font-semibold text-card-foreground">Recommendations</h4>
            <div className="space-y-2">
              {analysisResult.risk_analysis.recommendations.map((recommendation, index) => (
                <div key={index} className="flex items-start gap-2">
                  {analysisResult.risk_analysis.risk_level === 'low' ? (
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                  ) : (
                    <AlertTriangle className="h-4 w-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                  )}
                  <span className="text-sm text-muted-foreground">{recommendation}</span>
                </div>
              ))}
            </div>
          </div>

          {/* TLE Data */}
          <div className="space-y-3">
            <h4 className="font-semibold text-card-foreground">TLE Data</h4>
            <div className="bg-muted/50 p-3 rounded-lg">
              <pre className="text-xs text-muted-foreground font-mono whitespace-pre-wrap">
                {analysisResult.primary_object.tle.join('\n')}
              </pre>
            </div>
          </div>
        </CardContent>
      </Card>
    )}
  </div>
  )
}
