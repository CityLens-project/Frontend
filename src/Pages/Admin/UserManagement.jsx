import { useMemo, useState } from "react";
import { UserPlus } from "lucide-react";

import UserSummaryCards from "../../Components/Admin/UserManagement/UserSummaryCards";
import UserFilters from "../../Components/Admin/UserManagement/UserFilters";
import UsersTable from "../../Components/Admin/UserManagement/UsersTable";
import UserDetailsPanel from "../../Components/Admin/UserManagement/UserDetailsPanel";
import UserRegistrationChart from "../../Components/Admin/UserManagement/UserRegistrationChart";
import UserStatusChart from "../../Components/Admin/UserManagement/UserStatusChart";
import AddUserModal from "../../Components/Admin/UserManagement/AddUserModal";

import {
  initialUsersData,
  userSummaryData,
} from "../../Data/userManagement";

const PAGE_SIZE = 6;

function UserManagment() {
  const [users, setUsers] = useState(initialUsersData);
  const [selectedUser, setSelectedUser] = useState(initialUsersData[0]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortOrder, setSortOrder] = useState("newest");
  const [currentPage, setCurrentPage] = useState(1);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const [summary, setSummary] = useState(userSummaryData);

  const filteredUsers = useMemo(() => {
    let result = [...users];

    if (search.trim()) {
      const query = search.toLowerCase().trim();

      result = result.filter(
        (user) =>
          user.fullName.toLowerCase().includes(query) ||
          user.email.toLowerCase().includes(query) ||
          user.id.toLowerCase().includes(query)
      );
    }

    if (statusFilter !== "All") {
      result = result.filter(
        (user) => user.status === statusFilter
      );
    }

    result.sort((a, b) => {
      const dateA = new Date(a.registered);
      const dateB = new Date(b.registered);

      return sortOrder === "newest"
        ? dateB - dateA
        : dateA - dateB;
    });

    return result;
  }, [users, search, statusFilter, sortOrder]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredUsers.length / PAGE_SIZE)
  );

  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const updateSummary = (type, amount) => {
    setSummary((previous) =>
      previous.map((item) => {
        if (item.type === type) {
          return {
            ...item,
            value: Math.max(0, item.value + amount),
          };
        }

        return item;
      })
    );
  };

  const openAddModal = () => {
    setEditingUser(null);
    setIsModalOpen(true);
  };

  const openEditModal = (user) => {
    setEditingUser(user);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingUser(null);
  };

  const handleSaveUser = (formData) => {
    const emailExists = users.some(
      (user) =>
        user.email.toLowerCase() === formData.email.toLowerCase() &&
        user.id !== editingUser?.id
    );

    if (emailExists) {
      alert("This email is already registered.");
      return;
    }

    if (editingUser) {
      const updatedUser = {
        ...editingUser,
        ...formData,
      };

      setUsers((previous) =>
        previous.map((user) =>
          user.id === editingUser.id ? updatedUser : user
        )
      );

      setSelectedUser(updatedUser);
    } else {
      const newUser = {
        id: `U-${Date.now().toString().slice(-6)}`,
        ...formData,
        registered: new Date().toISOString().slice(0, 10),
        status: "Active",
        complaints: 0,
      };

      setUsers((previous) => [newUser, ...previous]);
      setSelectedUser(newUser);

      updateSummary("total", 1);
      updateSummary("active", 1);
      updateSummary("new", 1);

      setCurrentPage(1);
      setSearch("");
      setStatusFilter("All");
      setSortOrder("newest");
    }

    closeModal();
  };

  const handleToggleStatus = (user) => {
    const nextStatus =
      user.status === "Active" ? "Inactive" : "Active";

    const action =
      nextStatus === "Inactive" ? "deactivate" : "activate";

    const confirmed = window.confirm(
      `Are you sure you want to ${action} ${user.fullName}'s account?`
    );

    if (!confirmed) return;

    const updatedUser = {
      ...user,
      status: nextStatus,
    };

    setUsers((previous) =>
      previous.map((item) =>
        item.id === user.id ? updatedUser : item
      )
    );

    setSelectedUser((previous) =>
      previous?.id === user.id ? updatedUser : previous
    );

    if (nextStatus === "Inactive") {
      updateSummary("active", -1);
      updateSummary("inactive", 1);
    } else {
      updateSummary("active", 1);
      updateSummary("inactive", -1);
    }
  };

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  const handleSearchChange = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleStatusChange = (value) => {
    setStatusFilter(value);
    setCurrentPage(1);
  };

  const handleSortChange = (value) => {
    setSortOrder(value);
    setCurrentPage(1);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="text-sm text-gray-500 mb-2">
            Sadat City / Users Management
          </div>

          <h1 className="text-2xl font-bold text-gray-900">
            Users Management
          </h1>

          <p className="text-sm text-gray-500 mt-1">
            Manage and monitor registered citizen accounts.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 px-5 py-3 bg-blue-600 text-white text-sm font-medium rounded-xl hover:bg-blue-700 transition"
        >
          <UserPlus size={18} />
          Add User
        </button>
      </div>

      {/* Summary Cards */}
      <UserSummaryCards data={summary} />

      {/* Filters */}
      <UserFilters
        search={search}
        setSearch={handleSearchChange}
        statusFilter={statusFilter}
        setStatusFilter={handleStatusChange}
        sortOrder={sortOrder}
        setSortOrder={handleSortChange}
      />

      {/* Users Table and Details */}
      <div className="grid grid-cols-1 2xl:grid-cols-[minmax(0,2fr)_minmax(300px,0.85fr)] gap-5 items-stretch">
        <UsersTable
          users={paginatedUsers}
          selectedUser={selectedUser}
          onSelect={setSelectedUser}
          onEdit={openEditModal}
          onToggleStatus={handleToggleStatus}
          currentPage={currentPage}
          pageSize={PAGE_SIZE}
          totalUsers={filteredUsers.length}
          onPageChange={handlePageChange}
        />

        <UserDetailsPanel
          user={selectedUser}
          onEdit={openEditModal}
          onToggleStatus={handleToggleStatus}
        />
      </div>

      {/* User Analytics */}
      <div>
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-gray-900">
            User Analytics
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Registration trends and account status distribution.
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
          <UserRegistrationChart />
          <UserStatusChart />
        </div>
      </div>

      {/* Add / Edit Modal */}
      <AddUserModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onSave={handleSaveUser}
        editingUser={editingUser}
      />
    </div>
  );
}

export default UserManagment;
