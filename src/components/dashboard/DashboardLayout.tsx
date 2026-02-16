import {
  LayoutDashboard,
  Users,
  ClipboardCheck,
  GraduationCap,
  DollarSign,
  MessageSquare,
  Settings,
  Bell,
  Search,
} from "lucide-react";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", active: true },
  { icon: Users, label: "Students" },
  { icon: ClipboardCheck, label: "Attendance" },
  { icon: GraduationCap, label: "Marks" },
  { icon: DollarSign, label: "Fees" },
  { icon: MessageSquare, label: "Messages" },
  { icon: Settings, label: "Settings" },
];

const DashboardLayout = ({ children }: { children: React.ReactNode }) => (
  <div className="flex min-h-screen">
    {/* Sidebar */}
    <aside className="hidden w-[220px] flex-col bg-sidebar p-4 lg:flex">
      <div className="mb-8 flex items-center gap-2 px-2">
        <GraduationCap className="h-7 w-7 text-sidebar-primary" />
        <span className="text-lg font-bold text-sidebar-foreground">EduPulse</span>
      </div>
      <nav className="flex-1 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.label}
            className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
              item.active
                ? "bg-sidebar-accent text-sidebar-primary"
                : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
            }`}
          >
            <item.icon className="h-4.5 w-4.5" />
            {item.label}
          </button>
        ))}
      </nav>
      <div className="rounded-lg bg-sidebar-accent p-3">
        <p className="text-xs font-medium text-sidebar-foreground">Academic Year</p>
        <p className="text-sm font-bold text-sidebar-primary">2025 – 2026</p>
      </div>
    </aside>

    {/* Main */}
    <div className="flex flex-1 flex-col">
      {/* Top bar */}
      <header className="flex items-center justify-between border-b border-border bg-card px-6 py-3">
        <div className="flex items-center gap-3 lg:hidden">
          <GraduationCap className="h-6 w-6 text-primary" />
          <span className="text-base font-bold text-foreground">EduPulse</span>
        </div>
        <div className="hidden items-center gap-2 rounded-lg bg-muted px-3 py-2 lg:flex">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            placeholder="Search students, classes..."
            className="w-64 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
        </div>
        <div className="flex items-center gap-3">
          <button className="relative rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
            <Bell className="h-5 w-5" />
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-destructive" />
          </button>
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
              VP
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-medium text-foreground">V. Prakash</p>
              <p className="text-xs text-muted-foreground">Admin</p>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 overflow-y-auto p-4 md:p-6">{children}</main>
    </div>
  </div>
);

export default DashboardLayout;
