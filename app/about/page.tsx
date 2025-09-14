import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Satellite, ArrowLeft, Shield, Zap, Globe, Users, Award, Target } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-card to-background">
      {/* Navigation */}
      <nav className="border-b border-border/40 backdrop-blur-sm bg-background/80">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Satellite className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold text-foreground">SpaceGuard AI</span>
          </div>
          <Button variant="outline" asChild>
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Link>
          </Button>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-4">
              <Zap className="h-4 w-4 mr-1" />
              About SpaceGuard AI
            </Badge>
            <h1 className="text-4xl font-bold mb-4">Protecting Space Assets with AI</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We're pioneering the future of space safety through advanced artificial intelligence and real-time debris
              monitoring systems.
            </p>
          </div>

          {/* Mission Statement */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-primary" />
                Our Mission
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                SpaceGuard AI is dedicated to ensuring the safety and sustainability of space operations through
                cutting-edge artificial intelligence. We provide real-time space debris tracking, collision risk
                assessment, and predictive analytics to protect valuable space assets and enable the continued
                exploration and utilization of space.
              </p>
            </CardContent>
          </Card>

          {/* Key Features */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <Card>
              <CardHeader>
                <Shield className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Advanced AI Protection</CardTitle>
                <CardDescription>Machine learning algorithms trained on decades of orbital data</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Real-time threat detection</li>
                  <li>• Predictive collision modeling</li>
                  <li>• Automated risk assessment</li>
                  <li>• 99.8% accuracy rate</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Globe className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Global Coverage</CardTitle>
                <CardDescription>Comprehensive monitoring of Earth's orbital environment</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• 34,000+ tracked objects</li>
                  <li>• 24/7 continuous monitoring</li>
                  <li>• Multi-altitude coverage</li>
                  <li>• International data integration</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Statistics */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5 text-primary" />
                By the Numbers
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                <div>
                  <div className="text-2xl font-bold text-primary mb-1">34,000+</div>
                  <div className="text-sm text-muted-foreground">Objects Tracked</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary mb-1">150+</div>
                  <div className="text-sm text-muted-foreground">Space Agencies</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary mb-1">99.8%</div>
                  <div className="text-sm text-muted-foreground">Accuracy Rate</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary mb-1">24/7</div>
                  <div className="text-sm text-muted-foreground">Monitoring</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Team */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                Our Team
              </CardTitle>
              <CardDescription>World-class experts in space technology and artificial intelligence</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Users className="h-8 w-8 text-primary" />
                  </div>
                  <h4 className="font-semibold mb-1">Dr. Sarah Chen</h4>
                  <p className="text-sm text-muted-foreground mb-2">Chief Technology Officer</p>
                  <p className="text-xs text-muted-foreground">Former NASA JPL, 15+ years in orbital mechanics</p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Users className="h-8 w-8 text-primary" />
                  </div>
                  <h4 className="font-semibold mb-1">Dr. Michael Rodriguez</h4>
                  <p className="text-sm text-muted-foreground mb-2">Head of AI Research</p>
                  <p className="text-xs text-muted-foreground">MIT PhD, machine learning pioneer</p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Users className="h-8 w-8 text-primary" />
                  </div>
                  <h4 className="font-semibold mb-1">Dr. Elena Kowalski</h4>
                  <p className="text-sm text-muted-foreground mb-2">Director of Operations</p>
                  <p className="text-xs text-muted-foreground">ESA veteran, space debris expert</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Partners */}
          <Card>
            <CardHeader>
              <CardTitle>Trusted Partners</CardTitle>
              <CardDescription>Working with leading space agencies and organizations worldwide</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div className="p-4 border border-border/50 rounded-lg">
                  <div className="font-semibold text-sm">NASA</div>
                  <div className="text-xs text-muted-foreground">United States</div>
                </div>
                <div className="p-4 border border-border/50 rounded-lg">
                  <div className="font-semibold text-sm">ESA</div>
                  <div className="text-xs text-muted-foreground">Europe</div>
                </div>
                <div className="p-4 border border-border/50 rounded-lg">
                  <div className="font-semibold text-sm">JAXA</div>
                  <div className="text-xs text-muted-foreground">Japan</div>
                </div>
                <div className="p-4 border border-border/50 rounded-lg">
                  <div className="font-semibold text-sm">SpaceX</div>
                  <div className="text-xs text-muted-foreground">Commercial</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
