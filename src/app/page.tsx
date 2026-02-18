import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/button";
import { ArrowRight, BarChart3, Bell, CheckCircle2 } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="container mx-auto px-4 py-24 md:py-32">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              Know what your customers{" "}
              <span className="text-primary">really feel</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Real-time sentiment monitoring for local businesses. Get instant insights
              from reviews, social mentions, and customer feedback—all in one dashboard.
            </p>
            <div className="flex gap-4 justify-center">
              <Button size="lg">
                Start Free Trial
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline">
                View Demo
              </Button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="container mx-auto px-4 py-16 bg-muted/30">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">
              Everything you need to understand your customers
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="p-6 rounded-lg border bg-card">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <BarChart3 className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Live Sentiment Dashboard</h3>
                <p className="text-muted-foreground">
                  Watch customer sentiment flow in real-time. Track trends, spikes, and
                  sentiment shifts as they happen.
                </p>
              </div>

              <div className="p-6 rounded-lg border bg-card">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Bell className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Instant Alerts</h3>
                <p className="text-muted-foreground">
                  Get notified immediately when sentiment drops or a negative review
                  appears. React fast, protect your reputation.
                </p>
              </div>

              <div className="p-6 rounded-lg border bg-card">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <CheckCircle2 className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Easy Setup</h3>
                <p className="text-muted-foreground">
                  Connect your Google Business profile, Yelp, and social accounts in
                  minutes. No technical expertise required.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
