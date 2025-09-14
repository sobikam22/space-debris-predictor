"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { AlertTriangle, CheckCircle, Clock, Download, TrendingUp, Zap } from "lucide-react"

interface PredictionResult {
  collisionProbability: number
  riskLevel: "low" | "medium" | "high" | "critical"
  timeToClosestApproach: string
  minimumDistance: number
  confidenceLevel: number
  factors: Array<{
    name: string
    impact: number
    description: string
  }>
}

export function PredictionResults() {
  const [results, setResults] = useState<PredictionResult | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)

  useEffect(() => {
    const handlePredictionComplete = () => {
      setIsProcessing(true)

      // Simulate AI processing time
      setTimeout(() => {
        const mockResults: PredictionResult = {
          collisionProbability: Math.random() * 0.01, // 0-1% probability
          riskLevel: Math.random() > 0.7 ? "high" : Math.random() > 0.4 ? "medium" : "low",
          timeToClosestApproach: `${Math.floor(Math.random() * 72 + 1)} hours ${Math.floor(Math.random() * 60)} minutes`,
          minimumDistance: Math.random() * 5000 + 100, // 100-5100 meters
          confidenceLevel: Math.random() * 20 + 80, // 80-100%
          factors: [
            {
              name: "Orbital Uncertainty",
              impact: Math.random() * 40 + 10,
              description: "Position and velocity error propagation",
            },
            {
              name: "Atmospheric Drag",
              impact: Math.random() * 30 + 5,
              description: "Variable atmospheric density effects",
            },
            {
              name: "Solar Activity",
              impact: Math.random() * 25 + 5,
              description: "Solar radiation pressure variations",
            },
            {
              name: "Gravitational Perturbations",
              impact: Math.random() * 20 + 5,
              description: "Third-body gravitational influences",
            },
          ],
        }
        setResults(mockResults)
        setIsProcessing(false)
      }, 2000)
    }

    window.addEventListener("predictionComplete", handlePredictionComplete)
    return () => window.removeEventListener("predictionComplete", handlePredictionComplete)
  }, [])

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

  const getRiskIcon = (level: string) => {
    switch (level) {
      case "critical":
      case "high":
        return <AlertTriangle className="h-4 w-4" />
      case "medium":
        return <Clock className="h-4 w-4" />
      case "low":
        return <CheckCircle className="h-4 w-4" />
      default:
        return null
    }
  }

  if (isProcessing) {
    return (
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-card-foreground flex items-center">
            <Zap className="mr-2 h-5 w-5 text-primary animate-pulse" />
            AI Processing
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center">
              <Zap className="h-8 w-8 text-primary animate-pulse" />
            </div>
            <div>
              <h3 className="font-semibold text-card-foreground">Analyzing Orbital Mechanics</h3>
              <p className="text-sm text-muted-foreground">Neural network processing trajectory data...</p>
            </div>
            <Progress value={75} className="w-full" />
          </div>
        </CardContent>
      </Card>
    )
  }

  if (!results) {
    return (
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-card-foreground">Prediction Results</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 mx-auto bg-muted rounded-full flex items-center justify-center">
              <TrendingUp className="h-8 w-8 text-muted-foreground" />
            </div>
            <div>
              <h3 className="font-semibold text-card-foreground">Ready for Analysis</h3>
              <p className="text-sm text-muted-foreground">Configure parameters and run prediction to see results</p>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-card-foreground">Prediction Results</CardTitle>
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Risk Assessment */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-card-foreground">Risk Assessment</h3>
            <Badge className={getRiskColor(results.riskLevel)}>
              {getRiskIcon(results.riskLevel)}
              <span className="ml-1 capitalize">{results.riskLevel} Risk</span>
            </Badge>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Collision Probability</p>
              <p className="text-2xl font-bold text-card-foreground">
                {(results.collisionProbability * 100).toFixed(4)}%
              </p>
              <p className="text-xs text-muted-foreground">1 in {Math.round(1 / results.collisionProbability)}</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Confidence Level</p>
              <p className="text-2xl font-bold text-card-foreground">{results.confidenceLevel.toFixed(1)}%</p>
              <Progress value={results.confidenceLevel} className="w-full" />
            </div>
          </div>
        </div>

        {/* Encounter Details */}
        <div className="space-y-4">
          <h3 className="font-semibold text-card-foreground">Encounter Details</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Time to Closest Approach</p>
              <p className="font-medium text-card-foreground">{results.timeToClosestApproach}</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Minimum Distance</p>
              <p className="font-medium text-card-foreground">{results.minimumDistance.toFixed(0)} meters</p>
            </div>
          </div>
        </div>

        {/* Risk Factors */}
        <div className="space-y-4">
          <h3 className="font-semibold text-card-foreground">Contributing Factors</h3>
          <div className="space-y-3">
            {results.factors.map((factor, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-card-foreground">{factor.name}</span>
                  <span className="text-sm text-muted-foreground">{factor.impact.toFixed(1)}%</span>
                </div>
                <Progress value={factor.impact} className="w-full" />
                <p className="text-xs text-muted-foreground">{factor.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Recommendations */}
        <div className="space-y-2 p-4 bg-muted rounded-lg">
          <h4 className="font-medium text-card-foreground">AI Recommendations</h4>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>• Continue monitoring with 6-hour update intervals</li>
            <li>• Consider maneuver planning if probability exceeds 1:10,000</li>
            <li>• Update orbital elements within 24 hours for improved accuracy</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}
