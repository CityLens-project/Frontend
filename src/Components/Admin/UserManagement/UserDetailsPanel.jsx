import {
  UserRound,
  Mail,
  CalendarDays,
  MessageSquare,
  ShieldCheck,
  Pencil,
  UserRoundX,
  UserRoundCheck,
} from "lucide-react";

function UserDetailsPanel({ user, onEdit, onToggleStatus }) {
  if (!user) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 p-6 h-full flex flex-col items-center justify-center text-center min-h-[300px]">
        <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center mb-4">
          <UserRound size={25} className="text-gray-400" />
        </div>

        <h3 className="font-semibold text-gray-800">
          User Details
        </h3>

        <p className="text-sm text-gray-500 mt-2">
          Select a user from the table to view their information.
        </p>
      </div>
    );
  }

  const details = [
    {
      label: "Full Name",
      value: user.fullName,
      icon: UserRound,
    },
    {
      label: "Email",
      value: user.email,
      icon: Mail,
    },
    {
      label: "Registered",
      value: new Date(user.registered).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      icon: CalendarDays,
    },
    {
      label: "Complaints",
      value: `${user.complaints} submitted`,
      icon: MessageSquare,
    },
    {
      label: "Role",
      value: user.role,
      icon: ShieldCheck,
    },
  ];

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 h-full">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-base font-semibold text-gray-900">
            User Details
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Selected: {user.id}
          </p>
        </div>

        <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-semibold">
          {user.fullName
            .split(" ")
            .map((word) => word[0])
            .join("")
            .slice(0, 2)}
        </div>
      </div>

      <div className="space-y-4">
        {details.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="flex items-start justify-between gap-3 border-b border-gray-100 pb-3"
            >
              <div className="flex items-center gap-2 text-gray-500">
                <Icon size={16} />
                <span className="text-sm">{item.label}</span>
              </div>

              <span className="text-sm font-medium text-gray-800 text-right break-all">
                {item.value}
              </span>
            </div>
          );
        })}

        <div className="flex items-center justify-between pt-1">
          <span className="text-sm text-gray-500">Status</span>

          <span
            className={`px-3 py-1 rounded-full text-xs font-medium ${
              user.status === "Active"
                ? "bg-green-50 text-green-700"
                : "bg-gray-100 text-gray-600"
            }`}
          >
            {user.status}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 mt-6">
        <button
          onClick={() => onEdit(user)}
          className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg bg-blue-600 text-white text-sm hover:bg-blue-700 transition"
        >
          <Pencil size={15} />
          Edit
        </button>

        <button
          onClick={() => onToggleStatus(user)}
          className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg border border-gray-200 text-gray-700 text-sm hover:bg-gray-50 transition"
        >
          {user.status === "Active" ? (
            <>
              <UserRoundX size={15} />
              Deactivate
            </>
          ) : (
            <>
              <UserRoundCheck size={15} />
              Activate
            </>
          )}
        </button>
      </div>
    </div>
  );
}

export default UserDetailsPanel;
