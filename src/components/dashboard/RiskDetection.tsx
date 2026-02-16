import { AlertTriangle, TrendingDown, Clock, BookOpen } from "lucide-react";

const risks = [
  {
    student: "Karan Mehta",
    class: "9-B",
    flags: ["Low grades", "Irregular attendance"],
    severity: "high" as const,
    icon: <TrendingDown className="h-4 w-4" />,
  },
  {
    student: "Riya Desai",
    class: "10-A",
    flags: ["Fee overdue (3 months)"],
    severity: "medium" as const,
    icon: <Clock className="h-4 w-4" />,
  },
  {
    student: "Amit Verma",
    class: "8-C",
    flags: ["Absent 8 days", "Declining marks"],
    severity: "high" as const,
    icon: <BookOpen className="h-4 w-4" />,
  },
];

const severityStyles = {
  high: "border-destructive/30 bg-destructive/5",
  medium: "border-warning/30 bg-warning/5",
};

const severityBadge = {
  high: "bg-destructive/10 text-destructive",
  medium: "bg-warning/10 text-warning",
};

const RiskDetection = () => (
  <div className="glass-card rounded-lg p-5 animate-fade-in">
    <div className="mb-4 flex items-center gap-2">
      <AlertTriangle className="h-4.5 w-4.5 text-destructive risk-pulse" />
      <h3 className="text-base font-semibold text-foreground">Risk Detection</h3>
    </div>
    <p className="mb-4 text-xs text-muted-foreground">
      Students flagged by attendance, marks & fee patterns
    </p>
    <div className="space-y-3">
      {risks.map((r, i) => (
        <div
          key={i}
          className={`rounded-lg border p-3 ${severityStyles[r.severity]}`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className={`rounded-md p-1.5 ${severityBadge[r.severity]}`}>
                {r.icon}
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">{r.student}</p>
                <p className="text-xs text-muted-foreground">Class {r.class}</p>
              </div>
            </div>
            <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase ${severityBadge[r.severity]}`}>
              {r.severity}
            </span>
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {r.flags.map((f) => (
              <span key={f} className="rounded-full bg-background/80 px-2 py-0.5 text-[11px] text-muted-foreground">
                {f}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default RiskDetection;
