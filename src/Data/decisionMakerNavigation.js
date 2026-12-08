import {
  LayoutDashboard,
  ChartNoAxesColumnIncreasing,
  Route,
  Sparkles,
  MessageSquare,
  Map,
  FlaskConical,
} from "lucide-react";

export const decisionMakerNavItems = [
  { name: "Overview", path: "/dashboard/overview", icon: LayoutDashboard },
  { name: "Traffic analytics", path: "/dashboard/traffic-analytics", icon: ChartNoAxesColumnIncreasing },
  { name: "Road conditions", path: "/dashboard/road-conditions", icon: Route },
  { name: "AI predictions", path: "/dashboard/ai-predictions", icon: Sparkles },
  { name: "Complaints", path: "/dashboard/complaints", icon: MessageSquare },
  { name: "Open smart map", path: "/dashboard/smart-map", icon: Map },
  { name: "DSS & Simulation", path: "/dashboard/decision-support", icon: FlaskConical },
];

export const decisionMakerPageTitles = {
  "/dashboard/overview": "Overview",
  "/dashboard/traffic-analytics": "Traffic analytics",
  "/dashboard/road-conditions": "Road conditions",
  "/dashboard/ai-predictions": "AI predictions",
  "/dashboard/complaints": "Complaints",
  "/dashboard/smart-map": "Smart map",
  "/dashboard/decision-support": "DSS & Simulation",
};
