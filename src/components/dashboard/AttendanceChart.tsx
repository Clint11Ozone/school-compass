import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { day: "Mon", present: 1180, absent: 67 },
  { day: "Tue", present: 1195, absent: 52 },
  { day: "Wed", present: 1150, absent: 97 },
  { day: "Thu", present: 1200, absent: 47 },
  { day: "Fri", present: 1170, absent: 77 },
];

const AttendanceChart = () => (
  <div className="glass-card rounded-lg p-5 animate-fade-in">
    <div className="mb-4 flex items-center justify-between">
      <div>
        <h3 className="text-base font-semibold text-foreground">Attendance This Week</h3>
        <p className="text-sm text-muted-foreground">Daily present vs absent</p>
      </div>
      <div className="flex items-center gap-4 text-xs">
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-primary" />
          Present
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-destructive" />
          Absent
        </span>
      </div>
    </div>
    <ResponsiveContainer width="100%" height={240}>
      <BarChart data={data} barGap={2}>
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
        <XAxis dataKey="day" tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
        <Tooltip
          contentStyle={{
            backgroundColor: "hsl(var(--card))",
            border: "1px solid hsl(var(--border))",
            borderRadius: "8px",
            fontSize: 12,
          }}
        />
        <Bar dataKey="present" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
        <Bar dataKey="absent" fill="hsl(var(--destructive))" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  </div>
);

export default AttendanceChart;
