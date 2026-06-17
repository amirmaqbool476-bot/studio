
"use client";

import { useEffect, useState } from "react";
import { 
  Trophy, 
  Flame, 
  Clock, 
  ChevronRight, 
  BookOpen, 
  Target,
  Lightbulb
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  const [greeting, setGreeting] = useState("Good Morning");
  
  useEffect(() => {
    const hour = new Date().getHours();
    if (hour >= 12 && hour < 17) setGreeting("Good Afternoon");
    else if (hour >= 17) setGreeting("Good Evening");
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold">{greeting}, Alex!</h1>
          <p className="text-muted-foreground">You're 82% of the way to your weekly goal.</p>
        </div>
        <div className="flex gap-4">
          <StatBadge icon={<Flame className="text-orange-500 w-5 h-5" />} label="12 Day Streak" />
          <StatBadge icon={<Trophy className="text-yellow-500 w-5 h-5" />} label="1,240 XP" />
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Continue Learning */}
        <Card className="lg:col-span-2 overflow-hidden border-primary/10">
          <CardHeader className="bg-primary/5 pb-4">
            <div className="flex justify-between items-center">
              <div>
                <CardTitle className="font-headline">Continue Learning</CardTitle>
                <CardDescription>Pick up where you left off</CardDescription>
              </div>
              <BookOpen className="w-8 h-8 text-primary/40" />
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row gap-6 items-center">
              <div className="w-full md:w-1/3 aspect-video bg-muted rounded-lg overflow-hidden relative">
                <img 
                  src="https://picsum.photos/seed/physics/400/225" 
                  alt="Current Topic"
                  className="object-cover w-full h-full"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity cursor-pointer">
                  <div className="bg-primary p-3 rounded-full">
                    <Clock className="text-white" />
                  </div>
                </div>
              </div>
              <div className="flex-1 space-y-4">
                <div>
                  <h3 className="text-lg font-semibold">Laws of Motion: Newton's Second Law</h3>
                  <p className="text-sm text-muted-foreground">Module 4: Dynamics • 12 mins remaining</p>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span>Course Progress</span>
                    <span>65%</span>
                  </div>
                  <Progress value={65} className="h-2" />
                </div>
                <Button className="w-full md:w-auto">Resume Lesson</Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Daily Challenge */}
        <Card className="bg-gradient-to-br from-accent/20 to-primary/20 border-accent/20">
          <CardHeader>
            <div className="bg-accent/20 w-10 h-10 rounded-lg flex items-center justify-center mb-2">
              <Target className="text-accent" />
            </div>
            <CardTitle className="font-headline">Daily Physics Fact</CardTitle>
            <CardDescription>Boost your general knowledge</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="italic text-lg mb-6 leading-relaxed">
              "The speed of light in a vacuum is exactly 299,792,458 meters per second."
            </p>
            <div className="p-4 bg-background/50 rounded-xl border border-white/10">
              <h4 className="font-semibold flex items-center gap-2 mb-2">
                <Lightbulb className="w-4 h-4 text-yellow-500" /> Did you know?
              </h4>
              <p className="text-sm text-muted-foreground">
                Light travels around the Earth about 7.5 times in just one second!
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <TopicCard title="Mechanics" progress={80} color="text-primary" />
        <TopicCard title="Optics" progress={45} color="text-accent" />
        <TopicCard title="Electricity" progress={20} color="text-blue-400" />
        <TopicCard title="Thermodynamics" progress={10} color="text-orange-400" />
      </div>
    </div>
  );
}

function StatBadge({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-2 bg-card border border-border px-4 py-2 rounded-full shadow-sm">
      {icon}
      <span className="text-sm font-semibold">{label}</span>
    </div>
  );
}

function TopicCard({ title, progress, color }: { title: string; progress: number; color: string }) {
  return (
    <Card className="hover:shadow-md transition-shadow cursor-pointer group">
      <CardContent className="pt-6">
        <div className="flex justify-between items-start mb-4">
          <h3 className="font-headline font-semibold">{title}</h3>
          <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:translate-x-1 transition-transform" />
        </div>
        <div className="space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-muted-foreground">Progress</span>
            <span className={color}>{progress}%</span>
          </div>
          <Progress value={progress} className="h-1" />
        </div>
      </CardContent>
    </Card>
  );
}
