import {
  ClipboardList,
  CheckCircle,
  Clock,
  Users,
} from "lucide-react";

import StatCard from "./StatCard";

const DashboardStats = ({
  totalTasks,
  completedTasks,
  pendingTasks,
  totalMembers,
}) => {
  const stats = [
    {
      title: "Total Tasks",
      value: totalTasks,
      icon: <ClipboardList size={28} />,
      bgColor: "bg-blue-600",
    },
    {
      title: "Completed Tasks",
      value: completedTasks,
      icon: <CheckCircle size={28} />,
      bgColor: "bg-green-600",
    },
    {
      title: "Pending Tasks",
      value: pendingTasks,
      icon: <Clock size={28} />,
      bgColor: "bg-orange-500",
    },
    {
      title: "Total Team Members",
      value: totalMembers,
      icon: <Users size={28} />,
      bgColor: "bg-purple-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
      {stats.map((item, index) => (
        <StatCard
          key={index}
          title={item.title}
          value={item.value}
          icon={item.icon}
          bgColor={item.bgColor}
        />
      ))}
    </div>
  );
};

export default DashboardStats;