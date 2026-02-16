import DashboardLayout from "@/components/dashboard/DashboardLayout";
import StatsOverview from "@/components/dashboard/StatsOverview";
import AttendanceChart from "@/components/dashboard/AttendanceChart";
import RecentMarks from "@/components/dashboard/RecentMarks";
import FeeStatus from "@/components/dashboard/FeeStatus";
import Communications from "@/components/dashboard/Communications";
import RiskDetection from "@/components/dashboard/RiskDetection";

const Index = () => (
  <DashboardLayout>
    <div className="mb-6">
      <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
      <p className="text-sm text-muted-foreground">Welcome back — here's today's overview</p>
    </div>

    <StatsOverview />

    <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3">
      <div className="xl:col-span-2">
        <AttendanceChart />
      </div>
      <FeeStatus />
    </div>

    <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3">
      <div className="xl:col-span-2">
        <RecentMarks />
      </div>
      <RiskDetection />
    </div>

    <div className="mt-6">
      <Communications />
    </div>
  </DashboardLayout>
);

export default Index;
