import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Ambulance, Shield, Map, Clock } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Ambulance className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold">ResQ</h1>
          </div>
          <Button asChild data-testid="button-login">
            <a href="/api/login">Log In</a>
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-6 py-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-bold mb-4">Ambulance Dispatch System</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Efficiently manage your ambulance fleet and respond to emergencies faster. 
            Real-time tracking, smart dispatching, and comprehensive monitoring.
          </p>
          <Button size="lg" asChild data-testid="button-get-started">
            <a href="/api/login">Get Started</a>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <Card>
            <CardHeader>
              <Map className="h-10 w-10 text-primary mb-2" />
              <CardTitle className="text-lg">Live Map</CardTitle>
              <CardDescription>Track all ambulances in real-time on an interactive map</CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <Clock className="h-10 w-10 text-primary mb-2" />
              <CardTitle className="text-lg">Quick Dispatch</CardTitle>
              <CardDescription>Assign the nearest available ambulance in seconds</CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <Shield className="h-10 w-10 text-primary mb-2" />
              <CardTitle className="text-lg">Incident Management</CardTitle>
              <CardDescription>Create and track incidents from start to finish</CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <Ambulance className="h-10 w-10 text-primary mb-2" />
              <CardTitle className="text-lg">Fleet Control</CardTitle>
              <CardDescription>Manage vehicle status, equipment, and crew assignments</CardDescription>
            </CardHeader>
          </Card>
        </div>

        <Card className="max-w-2xl mx-auto">
          <CardHeader className="text-center">
            <CardTitle>Ready to optimize your emergency response?</CardTitle>
            <CardDescription>Sign in to access the dispatch dashboard</CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center">
            <Button size="lg" asChild data-testid="button-signin">
              <a href="/api/login">Sign In to Continue</a>
            </Button>
          </CardContent>
        </Card>
      </main>

      <footer className="border-t mt-16 py-6">
        <div className="container mx-auto px-6 text-center text-sm text-muted-foreground">
          ResQ Ambulance Dispatch System
        </div>
      </footer>
    </div>
  );
}
