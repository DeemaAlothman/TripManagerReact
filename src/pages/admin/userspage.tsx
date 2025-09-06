import React, { useEffect, useState } from "react";
import {
  useListUsers,
  useCreateUser,
  useDeleteUser,
} from "../../hooks/admin/useUserService";
import type { User, UserRole } from "../../type/types";

/* ✅ مودال إضافة مستخدم */
const AddUserModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: {
    name: string;
    phone?: string;
    password: string;
    role: UserRole;
  }) => void;
}> = ({ isOpen, onClose, onSubmit }) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>("ops");

  const handleSubmit = () => {
    if (!name || !password) return;
    onSubmit({ name, phone: phone || undefined, password, role });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg w-96 p-6">
        <h2 className="text-lg font-bold mb-4 text-emerald-600">Create User</h2>

        <div className="space-y-3">
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border rounded px-3 py-2"
          />

          <input
            type="text"
            placeholder="Phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full border rounded px-3 py-2"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border rounded px-3 py-2"
          />

          <select
            value={role}
            onChange={(e) => setRole(e.target.value as UserRole)}
            className="w-full border rounded px-3 py-2"
          >
            <option value="admin">Admin</option>
            <option value="booking">Booking</option>
            <option value="security">Security</option>
            <option value="ops">Ops</option>
          </select>
        </div>

        <div className="flex justify-end gap-2 mt-4">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded bg-slate-200 hover:bg-slate-300"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 rounded bg-gradient-to-r from-green-500 to-emerald-500 text-white"
          >
            Create
          </button>
        </div>
      </div>
    </div>
  );
};

/* ✅ مودال تأكيد الحذف */
const ConfirmDeleteModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  user?: User | null;
}> = ({ isOpen, onClose, onConfirm, user }) => {
  if (!isOpen || !user) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg w-96 p-6">
        <h2 className="text-lg font-bold mb-4 text-red-600">Confirm Delete</h2>
        <p className="mb-4 text-slate-700">
          هل أنت متأكد أنك تريد حذف المستخدم{" "}
          <span className="font-semibold">{user.name}</span>؟
        </p>
        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded bg-slate-200 hover:bg-slate-300"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 rounded bg-red-500 text-white hover:bg-red-600"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

const UsersPage: React.FC = () => {
  const [search, setSearch] = useState("");
  const [role, setRole] = useState<UserRole | undefined>(undefined);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  // ✅ state للرسائل
  const [message, setMessage] = useState<string | null>(null);
  const [messageType, setMessageType] = useState<"success" | "error" | null>(
    null
  );

  const { data, loading, error, listUsers } = useListUsers();
  const { createUser, loading: creating } = useCreateUser();
  const { deleteUser } = useDeleteUser();

  useEffect(() => {
    listUsers({ q: search, role, page: 1, pageSize: 20 });
  }, [search, role, listUsers]);

  // ✅ مساعدة: اخفاء الرسالة بعد 3 ثواني
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => {
        setMessage(null);
        setMessageType(null);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  const handleAddUser = async (formData: {
    name: string;
    phone?: string;
    password: string;
    role: UserRole;
  }) => {
    try {
      await createUser(formData);
      await listUsers({ q: search, role, page: 1, pageSize: 20 });
      setMessage("تم إنشاء المستخدم بنجاح ✅");
      setMessageType("success");
    } catch (e: any) {
      setMessage(e.message || "فشل إنشاء المستخدم");
      setMessageType("error");
    }
  };

  const handleDeleteUser = async () => {
    if (!selectedUser) return;
    try {
      await deleteUser(selectedUser.id);
      setIsDeleteModalOpen(false);
      setSelectedUser(null);
      await listUsers({ q: search, role, page: 1, pageSize: 20 });
      setMessage("تم حذف المستخدم بنجاح ✅");
      setMessageType("success");
    } catch (e: any) {
      if (e.response?.data?.message) {
        setMessage(e.response.data.message);
      } else {
        setMessage(e.message || "فشل الحذف");
      }
      setMessageType("error");
    }
  };

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4 text-emerald-600">
        Users Management
      </h1>

      {/* ✅ عرض الرسائل */}
      {message && (
        <div
          className={`mb-4 p-3 rounded ${
            messageType === "success"
              ? "bg-green-100 text-green-700 border border-green-300"
              : "bg-red-100 text-red-700 border border-red-300"
          }`}
        >
          {message}
        </div>
      )}

      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Search by name or phone"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded px-2 py-1"
        />

        <select
          value={role || ""}
          onChange={(e) =>
            setRole(e.target.value ? (e.target.value as UserRole) : undefined)
          }
          className="border rounded px-2 py-1"
        >
          <option value="">All Roles</option>
          <option value="admin">Admin</option>
          <option value="booking">Booking</option>
          <option value="security">Security</option>
          <option value="ops">Ops</option>
        </select>

        <button
          onClick={() => setIsModalOpen(true)}
          disabled={creating}
          className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-3 py-1 rounded"
        >
          + Add User
        </button>
      </div>

      {loading && <p>Loading users...</p>}
      {error && <p className="text-red-500">{error}</p>}
      {data && (
        <table className="w-full border-collapse border">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-2 py-1">ID</th>
              <th className="border px-2 py-1">Name</th>
              <th className="border px-2 py-1">Phone</th>
              <th className="border px-2 py-1">Role</th>
              <th className="border px-2 py-1">Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.items.map((user) => (
              <tr key={user.id}>
                <td className="border px-2 py-1">{user.id}</td>
                <td className="border px-2 py-1">{user.name}</td>
                <td className="border px-2 py-1">{user.phone || "-"}</td>
                <td className="border px-2 py-1">{user.role}</td>
                <td className="border px-2 py-1">
                  <button
                    onClick={() => {
                      setSelectedUser(user);
                      setIsDeleteModalOpen(true);
                    }}
                    className="bg-red-500 text-white px-2 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* مودال الإضافة */}
      <AddUserModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAddUser}
      />

      {/* مودال تأكيد الحذف */}
      <ConfirmDeleteModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDeleteUser}
        user={selectedUser}
      />
    </div>
  );
};

export default UsersPage;
