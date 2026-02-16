import { Users, CheckCircle, DollarSign, AlertTriangle, TrendingUp, TrendingDown } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  changeType: "positive" | "negative" | "neutral";
  icon: React.ReactNode;
  iconBg: string;
}

const StatCard = ({ title, value, change, changeType, icon, iconBg }: StatCardProps) => (
  <div className="glass-card stat-glow rounded-lg p-5 animate-fade-in">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm font-medium text-muted-foreground">{title}</p>
        <p className="mt-1 text-2xl font-bold text-foreground">{value}</p>
        <div className="mt-2 flex items-center gap-1">
          {changeType === "positive" ? (
            <TrendingUp className="h-3.5 w-3.5 text-success" />
          ) : changeType === "negative" ? (
            <TrendingDown className="h-3.5 w-3.5 text-destructive" />
          ) : null}
          <span className={`text-xs font-medium ${
            changeType === "positive" ? "text-success" : 
            changeType === "negative" ? "text-destructive" : "text-muted-foreground"
          }`}>
            {change}
          </span>
        </div>
      </div>
      <div className={`rounded-lg p-2.5 ${iconBg}`}>{icon}</div>
    </div>
  </div>
);

const stats: StatCardProps[] = [
  {
    title: "Total Students",
    value: "1,247",
    change: "+12 this month",
    changeType: "positive",
    icon: <Users className="h-5 w-5 text-primary-foreground" />,
    iconBg: "bg-primary",
  },
  {
    title: "Attendance Rate",
    value: "94.2%",
    change: "+1.3% vs last week",
    changeType: "positive",
    icon: <CheckCircle className="h-5 w-5 text-success-foreground" />,
    iconBg: "bg-success",
  },
  {
    title: "Fee Collection",
    value: "₹12.4L",
    change: "82% collected",
    changeType: "neutral",
    icon: <DollarSign className="h-5 w-5 text-warning-foreground" />,
    iconBg: "bg-warning",
  },
  {
    title: "At-Risk Students",
    value: "23",
    change: "+5 flagged today",
    changeType: "negative",
    icon: <AlertTriangle className="h-5 w-5 text-destructive-foreground" />,
    iconBg: "bg-destructive",
  },
];

const StatsOverview = () => (
  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
    {stats.map((stat) => (
      <StatCard key={stat.title} {...stat} />
    ))}
  </div>
);

export default StatsOverview;
