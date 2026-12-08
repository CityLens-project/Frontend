import {
  LayoutDashboard,
  Users,
  Database,
  Activity,
} from "lucide-react";

export const adminNavItems = [
  {
    name: "Overview",
    path: "/admin/overview",
    icon: LayoutDashboard,
  },
  {
    name: "User Management",
    path: "/admin/users",
    icon: Users,
  },
  {
    name: "System Data",
    path: "/admin/system-data",
    icon: Database,
  },
  {
    name: "System Monitoring",
    path: "/admin/system-monitoring",
    icon: Activity,
  },
];

export const adminPageTitles = {
  "/admin/overview": "Overview",
  "/admin/users": "User Management",
  "/admin/system-data": "System Data",
  "/admin/system-monitoring": "System Monitoring",
};
