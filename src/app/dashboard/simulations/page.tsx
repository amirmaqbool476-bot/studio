
"use client";

import { useState } from "react";
import { Play, RotateCcw, SlidersHorizontal, Info, Maximize2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function SimulationsPage() {
  const [velocity, setVelocity] = useState([45]);
  const [angle, setAngle] = useState([45]);
  const [gravity, setGravity] = useState([9.8]);

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-headline font-bold">PhySims Lab</h1>
          <p className="text-muted-foreground">Experiment with variables in virtual environments.</p>
        </div>
        <Tabs defaultValue="featured" className="w-[400px]">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="featured">Featured</TabsTrigger>
            <TabsTrigger value="mechanics">Mechanics</TabsTrigger>
            <TabsTrigger value="waves">Waves</TabsTrigger>
          </TabsList>
        </Tabs>
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
        {/* Main Simulation Viewport */}
        <Card className="xl:col-span-3 border-primary/20 bg-black overflow-hidden relative group">
          <div className="absolute top-4 left-4 z-10 flex gap-2">
            <Badge className="bg-primary/80 backdrop-blur">Projectile Motion</Badge>
            <Badge variant="outline" className="bg-black/50 backdrop-blur border-white/20 text-white">v={velocity}m/s, θ={angle}°</Badge>
          </div>
          <div className="absolute top-4 right-4 z-10 flex gap-2">
            <Button size="icon" variant="secondary" className="rounded-full h-8 w-8 bg-white/10 hover:bg-white/20 border-white/10 text-white">
              <Maximize2 size={14} />
            </Button>
          </div>

          <div className="aspect-[16/9] w-full flex items-center justify-center bg-[#050914] relative">
            {/* Visual placeholder for simulation canvas */}
            <div className="w-full h-full flex flex-col justify-end p-12">
              <div className="w-full border-b border-white/20 relative h-[80%]">
                <div className="absolute left-0 bottom-0 w-8 h-8 bg-red-500 rounded-full shadow-[0_0_20px_rgba(239,68,68,0.5)] transform -translate-x-1/2 translate-y-1/2" />
                <svg className="w-full h-full absolute inset-0 overflow-visible">
                  <path 
                    d={`M 0,200 Q 200,${200 - (velocity[0] * Math.sin(angle[0] * Math.PI / 180) * 2)} 400,200`} 
                    stroke="#2563EB" 
                    strokeWidth="4" 
                    fill="transparent" 
                    strokeDasharray="10 5"
                    className="opacity-60"
                  />
                </svg>
              </div>
            </div>
            
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <Button size="lg" className="rounded-full h-16 w-16 shadow-2xl">
                <Play className="fill-current ml-1" />
              </Button>
            </div>
          </div>

          <div className="bg-background/80 backdrop-blur border-t border-white/10 p-4 flex justify-between items-center">
            <div className="flex gap-4">
              <Button variant="outline" size="sm" className="gap-2 border-white/10 hover:bg-white/5">
                <RotateCcw size={14} /> Reset
              </Button>
              <Button size="sm" className="gap-2">
                <Play size={14} /> Run Simulation
              </Button>
            </div>
            <div className="text-xs text-muted-foreground font-mono">
              X: 12.4m | Y: 4.8m | t: 1.2s
            </div>
          </div>
        </Card>

        {/* Control Panel */}
        <Card className="xl:col-span-1 border-border/50 h-fit sticky top-8">
          <CardHeader>
            <div className="flex items-center gap-2 mb-2">
              <SlidersHorizontal className="text-primary w-5 h-5" />
              <CardTitle className="text-lg">Parameters</CardTitle>
            </div>
            <CardDescription>Adjust variables to see effects</CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            <div className="space-y-4">
              <div className="flex justify-between">
                <Label>Initial Velocity</Label>
                <span className="text-xs font-mono text-primary">{velocity} m/s</span>
              </div>
              <Slider value={velocity} onValueChange={setVelocity} max={100} step={1} />
            </div>

            <div className="space-y-4">
              <div className="flex justify-between">
                <Label>Launch Angle</Label>
                <span className="text-xs font-mono text-primary">{angle}°</span>
              </div>
              <Slider value={angle} onValueChange={setAngle} max={90} step={1} />
            </div>

            <div className="space-y-4">
              <div className="flex justify-between">
                <Label>Gravity</Label>
                <span className="text-xs font-mono text-primary">{gravity} m/s²</span>
              </div>
              <Slider value={gravity} onValueChange={setGravity} max={30} step={0.1} />
            </div>

            <div className="pt-4 border-t border-border flex flex-col gap-2">
              <Button variant="ghost" size="sm" className="justify-start gap-2 h-9 text-muted-foreground hover:text-foreground">
                <Info size={14} /> View Equations
              </Button>
              <Button variant="ghost" size="sm" className="justify-start gap-2 h-9 text-muted-foreground hover:text-foreground">
                <RotateCcw size={14} /> Restore Defaults
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function Badge({ children, className, variant = "default" }: { children: React.ReactNode; className?: string; variant?: string }) {
  const variants: any = {
    default: "bg-primary text-primary-foreground",
    outline: "border border-border text-foreground"
  };
  return (
    <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}
