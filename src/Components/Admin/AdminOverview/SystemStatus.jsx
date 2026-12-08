import {
  Server,
  Database,
  BrainCircuit,
  HardDrive,
  Clock,
  Activity,
  ArrowUpRight,
} from "lucide-react";

const systemServices = [
  {
    name: "Backend API",
    description: "API services",
    status: "Operational",
    icon: Server,
  },
  {
    name: "Database",
    description: "MongoDB connection",
    status: "Operational",
    icon: Database,
  },
  {
    name: "AI Services",
    description: "AI processing services",
    status: "Warning",
    icon: BrainCircuit,
  },
  {
    name: "Media Storage",
    description: "Images and uploaded files",
    status: "Operational",
    icon: HardDrive,
  },
];

function getStatusStyle(status) {
  switch (status) {
    case "Operational":
      return "bg-green-50 text-green-700";

    case "Warning":
      return "bg-amber-50 text-amber-700";

    case "Down":
      return "bg-red-50 text-red-700";

    default:
      return "bg-gray-100 text-gray-600";
  }
}

function SystemStatus() {
  const hasDownService = systemServices.some(
    (service) => service.status === "Down"
  );

  const hasWarning = systemServices.some(
    (service) => service.status === "Warning"
  );

  const overallStatus = hasDownService
    ? "Critical"
    : hasWarning
    ? "Warning"
    : "Operational";

  const overallStyle = getStatusStyle(overallStatus);

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 h-full">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">
            System Status
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Current status of CityLens services
          </p>
        </div>

        <div className="p-2 bg-gray-50 rounded-lg">
          <Activity size={20} className="text-gray-600" />
        </div>
      </div>

      <div className="bg-gray-50 rounded-xl p-4 mb-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">
              Overall System Health
            </p>

            <p className="text-lg font-semibold text-gray-900 mt-1">
              {overallStatus === "Operational"
                ? "All Systems Operational"
                : overallStatus === "Warning"
                ? "System Needs Attention"
                : "System Disruption"}
            </p>
          </div>

          <span
            className={`px-3 py-1.5 rounded-full text-xs font-semibold ${overallStyle}`}
          >
            {overallStatus}
          </span>
        </div>
      </div>

      <div className="space-y-4">
        {systemServices.map((service) => {
          const Icon = service.icon;

          return (
            <div
              key={service.name}
              className="flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center shrink-0">
                  <Icon size={19} className="text-gray-600" />
                </div>

                <div className="min-w-0">
                  <p className="text-sm font-medium text-gray-800">
                    {service.name}
                  </p>

                  <p className="text-xs text-gray-500 mt-0.5">
                    {service.description}
                  </p>
                </div>
              </div>

              <span
                className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${getStatusStyle(
                  service.status
                )}`}
              >
                {service.status}
              </span>
            </div>
          );
        })}
      </div>

      <div className="border-t border-gray-100 mt-5 pt-4 flex items-center justify-between">
        <div className="flex items-center gap-2 text-gray-500">
          <Clock size={15} />
          <span className="text-xs">Last checked</span>
        </div>

        <span className="text-xs font-medium text-gray-700">
          Demo data
        </span>
      </div>

      <button
        type="button"
        onClick={() =>
          window.location.assign("/admin/system-monitoring")
        }
        className="w-full mt-4 flex items-center justify-center gap-2 py-2.5 rounded-lg border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 transition"
      >
        View System Details
        <ArrowUpRight size={16} />
      </button>
    </div>
  );
}

export default SystemStatus;
