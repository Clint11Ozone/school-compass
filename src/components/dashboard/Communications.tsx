import { MessageSquare, Bell, Calendar } from "lucide-react";

const messages = [
  {
    icon: <Bell className="h-4 w-4" />,
    title: "PTM Scheduled — Class 10",
    desc: "Parent-teacher meeting on Feb 22, 3:00 PM",
    time: "2h ago",
    unread: true,
  },
  {
    icon: <MessageSquare className="h-4 w-4" />,
    title: "Mrs. Kapoor → Admin",
    desc: "Lab equipment request for Science dept.",
    time: "4h ago",
    unread: true,
  },
  {
    icon: <Calendar className="h-4 w-4" />,
    title: "Annual Day Rehearsal",
    desc: "Rehearsal schedule shared with Class 8-12",
    time: "Yesterday",
    unread: false,
  },
  {
    icon: <MessageSquare className="h-4 w-4" />,
    title: "Transport Update",
    desc: "Route 4 timings changed effective Monday",
    time: "Yesterday",
    unread: false,
  },
];

const Communications = () => (
  <div className="glass-card rounded-lg p-5 animate-fade-in">
    <div className="mb-4 flex items-center justify-between">
      <h3 className="text-base font-semibold text-foreground">Messages & Notices</h3>
      <span className="rounded-full bg-primary px-2 py-0.5 text-xs font-semibold text-primary-foreground">
        2 new
      </span>
    </div>
    <div className="space-y-1">
      {messages.map((m, i) => (
        <div
          key={i}
          className={`flex gap-3 rounded-md p-3 transition-colors hover:bg-accent/50 ${
            m.unread ? "bg-accent/30" : ""
          }`}
        >
          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            {m.icon}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-foreground">{m.title}</p>
            <p className="truncate text-xs text-muted-foreground">{m.desc}</p>
          </div>
          <span className="shrink-0 text-xs text-muted-foreground">{m.time}</span>
        </div>
      ))}
    </div>
  </div>
);

export default Communications;
