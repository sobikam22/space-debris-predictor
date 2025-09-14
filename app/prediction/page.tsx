import { AuthGuard } from "@/components/auth-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { PredictionForm } from "@/components/prediction-form"
import { PredictionResults } from "@/components/prediction-results"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Target, Brain, Zap } from "lucide-react"

export default function PredictionPage() {
  return (
    <AuthGuard>
      <DashboardLayout>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground flex items-center">
                <Target className="mr-3 h-8 w-8 text-primary" />
                AI Debris Risk Prediction
              </h1>
              <p className="text-muted-foreground">
                Generate precise collision probability assessments using advanced machine learning models
              </p>
            </div>
          </div>

          {/* AI Model Info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="bg-card border-border">
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <Brain className="h-8 w-8 text-primary" />
                  <div>
                    <h3 className="font-semibold text-card-foreground">Neural Network Model</h3>
                    <p className="text-sm text-muted-foreground">Deep learning orbital mechanics</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-card border-border">
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <Zap className="h-8 w-8 text-secondary" />
                  <div>
                    <h3 className="font-semibold text-card-foreground">Real-time Processing</h3>
                    <p className="text-sm text-muted-foreground">Sub-second prediction generation</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-card border-border">
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <Target className="h-8 w-8 text-accent" />
                  <div>
                    <h3 className="font-semibold text-card-foreground">99.7% Accuracy</h3>
                    <p className="text-sm text-muted-foreground">Validated against historical data</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-card-foreground">Prediction Parameters</CardTitle>
                <CardDescription>Configure orbital parameters for risk assessment</CardDescription>
              </CardHeader>
              <CardContent>
                <PredictionForm />
              </CardContent>
            </Card>

            <PredictionResults />
          </div>
        </div>
      </DashboardLayout>
    </AuthGuard>
  )
}
