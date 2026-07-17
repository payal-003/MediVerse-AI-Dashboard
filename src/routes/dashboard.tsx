import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard, HeartPulse, FileText, Calendar, Pill, Brain,
  Utensils, Phone, Sparkles, Settings, LogOut, Search, Bell, Moon, Sun, Activity, MessageSquare
} from "lucide-react";
import { useTheme } from "@/components/theme-provider";
import { Input } from "@/components/ui/input";
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel,
  SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger,
  SidebarHeader, SidebarFooter, useSidebar,
} from "@/components/ui/sidebar";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — MediVerse AI" },
      { name: "description", content: "Your personalized MediVerse AI health dashboard." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: DashboardLayout,
});

const nav = [
  { to: "/dashboard", label: "Overview", icon: LayoutDashboard, exact: true },
  { to: "/dashboard/vitals", label: "Vitals", icon: HeartPulse },
  { to: "/dashboard/records", label: "Medical Vault", icon: FileText },
  { to: "/dashboard/appointments", label: "Appointments", icon: Calendar },
  { to: "/dashboard/medicine", label: "Medicine", icon: Pill },
  { to: "/dashboard/ai-chat", label: "AI Copilot", icon: MessageSquare },
  { to: "/dashboard/mental", label: "Mental Health", icon: Brain },
  { to: "/dashboard/diet", label: "Diet Planner", icon: Utensils },
  { to: "/dashboard/emergency", label: "Emergency SOS", icon: Phone },
] as const;

function DashboardLayout() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-muted/30">
        <AppSidebar />
        <div className="flex flex-1 flex-col min-w-0">
          <TopBar />
          <main className="flex-1 p-4 md:p-8">
            <Outlet />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}

function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const pathname = useRouterState({ select: (r) => r.location.pathname });

  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border">
      <SidebarHeader className="p-4">
        <Link to="/" className="flex items-center gap-2">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-primary shadow-glow">
            <Activity className="h-5 w-5 text-white" />
          </span>
          {!collapsed && <span className="text-lg font-bold">MediVerse<span className="gradient-text"> AI</span></span>}
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Care</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {nav.map((item) => {
                const active = "exact" in item && item.exact ? pathname === item.to : pathname.startsWith(item.to);
                return (
                  <SidebarMenuItem key={item.to}>
                    <SidebarMenuButton asChild isActive={active} tooltip={item.label}>
                      <Link to={item.to} className="flex items-center gap-3">
                        <item.icon className="h-4 w-4" />
                        {!collapsed && <span>{item.label}</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Settings"><Settings className="h-4 w-4" />{!collapsed && <span>Settings</span>}</SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip="Sign out">
              <Link to="/"><LogOut className="h-4 w-4" />{!collapsed && <span>Sign out</span>}</Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}

function TopBar() {
  const { theme, toggle } = useTheme();
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border/60 bg-background/80 px-4 backdrop-blur md:px-6">
      <SidebarTrigger className="shrink-0" />
      <div className="relative hidden max-w-sm flex-1 md:block">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder="Search records, doctors, medicines..." className="rounded-full pl-9 bg-muted/60 border-transparent focus-visible:border-border" />
      </div>
      <div className="ml-auto flex items-center gap-2">
        <button onClick={toggle} aria-label="Toggle theme" className="grid h-9 w-9 place-items-center rounded-full border border-border/60 hover:bg-accent/40 transition">
          {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
        <button aria-label="Notifications" className="relative grid h-9 w-9 place-items-center rounded-full border border-border/60 hover:bg-accent/40 transition">
          <Bell className="h-4 w-4" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-destructive" />
        </button>
        <div className="ml-1 hidden items-center gap-2 rounded-full border border-border/60 py-1 pl-1 pr-3 sm:flex">
          <div className="grid h-7 w-7 place-items-center rounded-full bg-gradient-primary text-xs font-bold text-primary-foreground">AR</div>
          <div className="text-xs">
            <div className="font-semibold leading-none">Arjun R.</div>
            <div className="text-muted-foreground">Premium</div>
          </div>
        </div>
      </div>
    </header>
  );
}

// Re-export the Sparkles icon reference for suppressing unused import when needed
export { Sparkles };
