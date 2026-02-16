import { Badge } from "@/components/ui/badge";

const marks = [
  { student: "Aarav Sharma", class: "10-A", subject: "Mathematics", score: 92, grade: "A+" },
  { student: "Priya Patel", class: "10-B", subject: "Science", score: 78, grade: "B+" },
  { student: "Rohan Gupta", class: "9-A", subject: "English", score: 85, grade: "A" },
  { student: "Ananya Singh", class: "10-A", subject: "History", score: 65, grade: "B" },
  { student: "Karan Mehta", class: "9-B", subject: "Mathematics", score: 45, grade: "D" },
];

const gradeColor = (grade: string) => {
  if (grade.startsWith("A")) return "bg-success/10 text-success border-success/20";
  if (grade.startsWith("B")) return "bg-info/10 text-info border-info/20";
  return "bg-destructive/10 text-destructive border-destructive/20";
};

const RecentMarks = () => (
  <div className="glass-card rounded-lg p-5 animate-fade-in">
    <h3 className="mb-4 text-base font-semibold text-foreground">Recent Marks</h3>
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border text-left text-muted-foreground">
            <th className="pb-3 font-medium">Student</th>
            <th className="pb-3 font-medium">Class</th>
            <th className="pb-3 font-medium">Subject</th>
            <th className="pb-3 font-medium text-right">Score</th>
            <th className="pb-3 font-medium text-right">Grade</th>
          </tr>
        </thead>
        <tbody>
          {marks.map((m, i) => (
            <tr key={i} className="border-b border-border/50 last:border-0">
              <td className="py-3 font-medium text-foreground">{m.student}</td>
              <td className="py-3 text-muted-foreground">{m.class}</td>
              <td className="py-3 text-muted-foreground">{m.subject}</td>
              <td className="py-3 text-right font-medium text-foreground">{m.score}/100</td>
              <td className="py-3 text-right">
                <Badge variant="outline" className={gradeColor(m.grade)}>{m.grade}</Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default RecentMarks;
