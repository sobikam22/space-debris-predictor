"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Satellite, ArrowLeft } from "lucide-react"
import { PredictionForm } from "@/components/prediction-form"

export default function PredictorPage() {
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
              <Link href="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
              </Link>
            </Button>
            <Button asChild>
              <Link href="/orbital-view">3D Orbital View</Link>
            </Button>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-4">Space Debris Risk Predictor</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Select satellites from the Space-Track database to analyze collision risks and receive AI-powered safety recommendations.
            </p>
          </div>

          {/* Prediction Form */}
          <PredictionForm />
        </div>
      </div>
    </div>
  )
}
