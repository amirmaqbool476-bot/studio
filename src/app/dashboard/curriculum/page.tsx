
"use client";

import { 
  Atom, 
  Wind, 
  Thermometer, 
  Waves, 
  Zap, 
  Magnet, 
  Sun,
  Layers,
  CheckCircle2
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const chapters = [
  {
    category: "Mechanics",
    icon: <Atom className="w-6 h-6" />,
    topics: [
      { name: "Units & Measurements", status: "completed", progress: 100 },
      { name: "Vectors & Scalars", status: "completed", progress: 100 },
      { name: "Laws of Motion", status: "ongoing", progress: 65 },
      { name: "Work, Energy & Power", status: "locked", progress: 0 },
      { name: "Gravitation", status: "locked", progress: 0 }
    ],
    color: "bg-blue-500/10 text-blue-500 border-blue-500/20"
  },
  {
    category: "Thermodynamics",
    icon: <Thermometer className="w-6 h-6" />,
    topics: [
      { name: "Heat & Temperature", status: "locked", progress: 0 },
      { name: "Thermal Expansion", status: "locked", progress: 0 },
      { name: "Laws of Thermodynamics", status: "locked", progress: 0 }
    ],
    color: "bg-orange-500/10 text-orange-500 border-orange-500/20"
  },
  {
    category: "Optics",
    icon: <Sun className="w-6 h-6" />,
    topics: [
      { name: "Reflection & Mirrors", status: "locked", progress: 0 },
      { name: "Refraction & Lenses", status: "locked", progress: 0 },
      { name: "Optical Instruments", status: "locked", progress: 0 }
    ],
    color: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
  },
  {
    category: "Electricity",
    icon: <Zap className="w-6 h-6" />,
    topics: [
      { name: "Electrostatics", status: "locked", progress: 0 },
      { name: "Current Electricity", status: "locked", progress: 0 },
      { name: "Capacitors", status: "locked", progress: 0 }
    ],
    color: "bg-cyan-500/10 text-cyan-500 border-cyan-500/20"
  }
];

export default function CurriculumPage() {
  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <header>
        <h1 className="text-3xl font-headline font-bold">Physics Curriculum Hub</h1>
        <p className="text-muted-foreground">Systematic learning paths for Higher Secondary Mastery.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {chapters.map((chapter, idx) => (
          <Card key={idx} className="border-border/50 overflow-hidden bg-card/50">
            <CardHeader className={`flex flex-row items-center gap-4 border-b ${chapter.color}`}>
              <div className="p-2 bg-background rounded-lg shadow-sm">
                {chapter.icon}
              </div>
              <div className="flex-1">
                <CardTitle className="font-headline text-xl">{chapter.category}</CardTitle>
                <CardDescription className="text-current/70">
                  {chapter.topics.length} Modules • 1 Ongoing
                </CardDescription>
              </div>
              <Badge variant="outline" className="border-current/20 font-bold">
                {Math.round(chapter.topics.reduce((acc, t) => acc + t.progress, 0) / chapter.topics.length)}%
              </Badge>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-border">
                {chapter.topics.map((topic, tIdx) => (
                  <div 
                    key={tIdx} 
                    className={`flex items-center justify-between p-4 transition-colors hover:bg-muted/50 cursor-pointer ${topic.status === 'locked' ? 'opacity-60 grayscale-[0.5]' : ''}`}
                  >
                    <div className="flex items-center gap-3">
                      {topic.status === 'completed' ? (
                        <CheckCircle2 className="w-5 h-5 text-green-500" />
                      ) : topic.status === 'ongoing' ? (
                        <div className="w-5 h-5 rounded-full border-2 border-primary border-t-transparent animate-spin" />
                      ) : (
                        <Layers className="w-5 h-5 text-muted-foreground" />
                      )}
                      <div>
                        <p className="font-medium text-sm">{topic.name}</p>
                        {topic.progress > 0 && (
                          <div className="flex items-center gap-2 mt-1">
                            <Progress value={topic.progress} className="w-20 h-1" />
                            <span className="text-[10px] text-muted-foreground">{topic.progress}%</span>
                          </div>
                        )}
                      </div>
                    </div>
                    {topic.status === 'locked' && (
                      <Badge variant="secondary" className="text-[10px] uppercase font-bold tracking-tight">Locked</Badge>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
