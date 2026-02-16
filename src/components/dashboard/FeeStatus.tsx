const fees = [
  { label: "Fully Paid", count: 890, pct: 71, color: "bg-success" },
  { label: "Partial", count: 234, pct: 19, color: "bg-warning" },
  { label: "Overdue", count: 123, pct: 10, color: "bg-destructive" },
];

const FeeStatus = () => (
  <div className="glass-card rounded-lg p-5 animate-fade-in">
    <h3 className="mb-1 text-base font-semibold text-foreground">Fee Collection</h3>
    <p className="mb-4 text-sm text-muted-foreground">Current term status</p>

    {/* Progress bar */}
    <div className="mb-5 flex h-3 overflow-hidden rounded-full bg-muted">
      {fees.map((f) => (
        <div key={f.label} className={`${f.color} transition-all`} style={{ width: `${f.pct}%` }} />
      ))}
    </div>

    <div className="space-y-3">
      {fees.map((f) => (
        <div key={f.label} className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className={`h-2.5 w-2.5 rounded-full ${f.color}`} />
            <span className="text-sm text-foreground">{f.label}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-foreground">{f.count}</span>
            <span className="text-xs text-muted-foreground">{f.pct}%</span>
          </div>
        </div>
      ))}
    </div>

    <div className="mt-5 rounded-md bg-accent p-3">
      <p className="text-xs font-medium text-accent-foreground">
        ₹2.18L overdue — 42 reminders sent this week
      </p>
    </div>
  </div>
);

export default FeeStatus;
