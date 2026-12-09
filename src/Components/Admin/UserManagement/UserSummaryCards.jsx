import {
  Users,
  UserCheck,
  UserX,
  UserPlus,
} from "lucide-react";

const icons = {
  total: Users,
  active: UserCheck,
  inactive: UserX,
  new: UserPlus,
};

const iconStyles = {
  total: "bg-blue-50 text-blue-600",
  active: "bg-green-50 text-green-600",
  inactive: "bg-gray-100 text-gray-600",
  new: "bg-purple-50 text-purple-600",
};

function UserSummaryCards({ data }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {data.map((item) => {
        const Icon = icons[item.type];

        return (
          <div
            key={item.type}
            className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-sm transition"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500">
                  {item.title}
                </p>

                <h3 className="text-2xl font-bold text-gray-900 mt-2">
                  {item.value.toLocaleString()}
                </h3>
              </div>

              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center ${iconStyles[item.type]}`}
              >
                <Icon size={20} />
              </div>
            </div>

            <p className="text-xs text-gray-500 mt-3">
              {item.description}
            </p>
          </div>
        );
      })}
    </div>
  );
}

export default UserSummaryCards;
