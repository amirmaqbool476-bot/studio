
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  BookOpen, 
  Zap, 
  Play, 
  Sigma, 
  Target, 
  BarChart3, 
  Globe,
  Settings,
  HelpCircle,
  Atom
} from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Curriculum', href: '/dashboard/curriculum', icon: BookOpen },
  { name: 'AI Tutor', href: '/dashboard/tutor', icon: Zap },
  { name: 'Simulations', href: '/dashboard/simulations', icon: Play },
  { name: 'Formula Vault', href: '/dashboard/formulas', icon: Sigma },
  { name: 'Adaptive Tests', href: '/dashboard/quizzes', icon: Target },
  { name: 'Physics in Wild', href: '/dashboard/wild', icon: Globe },
  { name: 'Performance', href: '/dashboard/analytics', icon: BarChart3 },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <div className="flex flex-col w-64 bg-sidebar border-r border-sidebar-border min-h-screen">
      <div className="p-6 flex items-center gap-3">
        <div className="bg-primary p-2 rounded-lg">
          <Atom className="w-6 h-6 text-primary-foreground" />
        </div>
        <span className="font-headline font-bold text-xl tracking-tight">Kinetic Lab</span>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1">
        {navigation.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "group flex items-center px-3 py-2 text-sm font-medium rounded-md transition-all duration-200",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              )}
            >
              <item.icon
                className={cn(
                  "mr-3 h-5 w-5 flex-shrink-0 transition-colors",
                  isActive ? "text-primary-foreground" : "text-muted-foreground group-hover:text-sidebar-accent-foreground"
                )}
              />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-sidebar-border space-y-1">
        <Link
          href="/dashboard/settings"
          className="group flex items-center px-3 py-2 text-sm font-medium text-sidebar-foreground rounded-md hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
        >
          <Settings className="mr-3 h-5 w-5 text-muted-foreground group-hover:text-sidebar-accent-foreground" />
          Settings
        </Link>
        <Link
          href="/dashboard/help"
          className="group flex items-center px-3 py-2 text-sm font-medium text-sidebar-foreground rounded-md hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
        >
          <HelpCircle className="mr-3 h-5 w-5 text-muted-foreground group-hover:text-sidebar-accent-foreground" />
          Support
        </Link>
      </div>
    </div>
  );
}
