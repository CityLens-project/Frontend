import { Eye, Pencil, UserRoundX, UserRoundCheck } from "lucide-react";

function UsersTable({
  users,
  selectedUser,
  onSelect,
  onEdit,
  onToggleStatus,
  currentPage,
  pageSize,
  totalUsers,
  onPageChange,
}) {
  const totalPages = Math.max(1, Math.ceil(totalUsers / pageSize));

  const getStatusStyle = (status) =>
    status === "Active"
      ? "bg-green-50 text-green-700"
      : "bg-gray-100 text-gray-600";

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <div className="p-5 border-b border-gray-100">
        <h2 className="text-base font-semibold text-gray-900">
          Registered Users
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          View and manage citizen accounts
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left min-w-[850px]">
          <thead className="bg-gray-50">
            <tr className="text-xs text-gray-500 uppercase tracking-wide">
              <th className="px-5 py-4 font-medium">User ID</th>
              <th className="px-5 py-4 font-medium">Full Name</th>
              <th className="px-5 py-4 font-medium">Email</th>
              <th className="px-5 py-4 font-medium">Registered</th>
              <th className="px-5 py-4 font-medium">Status</th>
              <th className="px-5 py-4 font-medium">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {users.length > 0 ? (
              users.map((user) => (
                <tr
                  key={user.id}
                  onClick={() => onSelect(user)}
                  className={`cursor-pointer transition hover:bg-gray-50 ${
                    selectedUser?.id === user.id ? "bg-blue-50/50" : ""
                  }`}
                >
                  <td className="px-5 py-4 text-sm font-medium text-gray-700">
                    {user.id}
                  </td>

                  <td className="px-5 py-4 text-sm font-medium text-gray-900">
                    {user.fullName}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {user.email}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600 whitespace-nowrap">
                    {new Date(user.registered).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusStyle(
                        user.status
                      )}`}
                    >
                      {user.status}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div
                      className="flex items-center gap-2"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        onClick={() => onSelect(user)}
                        title="View user"
                        className="p-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50"
                      >
                        <Eye size={16} />
                      </button>

                      <button
                        onClick={() => onEdit(user)}
                        title="Edit user"
                        className="p-2 border border-gray-200 rounded-lg text-blue-600 hover:bg-blue-50"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        onClick={() => onToggleStatus(user)}
                        title={
                          user.status === "Active"
                            ? "Deactivate user"
                            : "Activate user"
                        }
                        className="p-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50"
                      >
                        {user.status === "Active" ? (
                          <UserRoundX size={16} />
                        ) : (
                          <UserRoundCheck size={16} />
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="6"
                  className="text-center py-12 text-sm text-gray-500"
                >
                  No users found matching your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="px-5 py-4 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-3">
        <p className="text-xs text-gray-500">
          Showing {totalUsers === 0 ? 0 : (currentPage - 1) * pageSize + 1}
          {" - "}
          {Math.min(currentPage * pageSize, totalUsers)} of{" "}
          {totalUsers} users
        </p>

        <div className="flex items-center gap-2">
          <button
            disabled={currentPage === 1}
            onClick={() => onPageChange(currentPage - 1)}
            className="px-3 py-2 text-sm border border-gray-200 rounded-lg disabled:opacity-40 hover:bg-gray-50"
          >
            Previous
          </button>

          <span className="text-sm text-gray-600 px-2">
            {currentPage} / {totalPages}
          </span>

          <button
            disabled={currentPage === totalPages}
            onClick={() => onPageChange(currentPage + 1)}
            className="px-3 py-2 text-sm border border-gray-200 rounded-lg disabled:opacity-40 hover:bg-gray-50"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

export default UsersTable;
