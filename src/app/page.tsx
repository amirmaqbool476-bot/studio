
import Link from "next/link";
import { ArrowRight, Zap, Globe, Shield, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <h1 className="text-5xl md:text-7xl font-headline font-bold mb-6 tracking-tight bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            Master Physics with <br /> Precision and Insight
          </h1>
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Interactive simulations, Socratic AI tutoring, and deep conceptual learning 
            designed for Higher Secondary students and competitive aspirants.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="rounded-full h-14 px-8 text-lg font-semibold" asChild>
              <Link href="/dashboard">
                Start Learning Now <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="rounded-full h-14 px-8 text-lg font-semibold border-primary/20 hover:bg-primary/10">
              Watch Demo
            </Button>
          </div>
        </div>

        {/* Decorative background blur */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] -z-0 opacity-30" />
      </section>

      {/* Features Grid */}
      <section className="py-24 px-6 lg:px-8 bg-card/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Zap className="w-8 h-8 text-primary" />}
              title="Socratic AI Tutor"
              description="Our AI doesn't just give answers. It guides you through the problem-solving process with step-by-step Socratic hints."
            />
            <FeatureCard 
              icon={<Globe className="w-8 h-8 text-accent" />}
              title="Interactive Lab"
              description="Experience physics in real-time with web-based simulations. Change variables and observe instantaneous results."
            />
            <FeatureCard 
              icon={<BookOpen className="w-8 h-8 text-primary" />}
              title="Full Curriculum"
              description="Comprehensive coverage of Grades 11-12 syllabus. From Mechanics to Modern Physics, we have it all mapped out."
            />
          </div>
        </div>
      </section>

      <footer className="mt-auto py-12 px-6 lg:px-8 border-t border-border">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="font-headline font-bold text-xl">Kinetic Lab</span>
          </div>
          <p className="text-sm text-muted-foreground">© 2024 Kinetic Lab. Built for the future of physics education.</p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="p-8 rounded-2xl bg-background border border-border/50 hover:border-primary/30 transition-all duration-300">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-headline font-semibold mb-3">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{description}</p>
    </div>
  );
}
