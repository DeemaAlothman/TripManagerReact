import React, { useEffect, useState } from "react";
import { useAuth } from "../hooks/useAuth";
import type { User } from "../type/types";

const ProfilePage: React.FC = () => {
  const { user, fetchProfile, updateProfile, changePassword, loading } =
    useAuth();

  const [editData, setEditData] = useState<Partial<User>>({});
  const [passwords, setPasswords] = useState({
    oldPassword: "",
    newPassword: "",
  });
  const [message, setMessage] = useState<string | null>(null);

  // 🟢 جلب البروفايل عند أول تحميل
  useEffect(() => {
    fetchProfile();
  }, []);

  // 🟢 تحديث البيانات
  const handleUpdate = async () => {
    try {
      if (!editData.name && !editData.phone) return;
      await updateProfile(editData);
      setEditData({});
      setMessage("✅ تم تحديث الملف الشخصي بنجاح");
    } catch (err: any) {
      const serverMsg = err.response?.data?.message || err.message;
      if (serverMsg.includes("Phone already used")) {
        setMessage("❌ رقم الهاتف مستخدم من قبل، يرجى اختيار رقم آخر");
      } else {
        setMessage(`❌ ${serverMsg}`);
      }
    }
  };

  // 🟢 تغيير كلمة المرور
  const handleChangePassword = async () => {
    try {
      if (!passwords.oldPassword || !passwords.newPassword) return;
      await changePassword(passwords);
      setPasswords({ oldPassword: "", newPassword: "" });
      setMessage("✅ تم تغيير كلمة المرور بنجاح");
    } catch (err: any) {
      const serverMsg = err.response?.data?.message || err.message;
      setMessage(`❌ ${serverMsg}`);
    }
  };

  if (loading) return <p>⏳ جاري التحميل...</p>;

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h2 className="text-2xl font-bold mb-4">الملف الشخصي</h2>

      {/* 🟡 رسائل التنبيه */}
      {message && (
        <div
          className={`mb-4 p-3 rounded flex items-center gap-2 ${
            message.startsWith("✅")
              ? "bg-green-100 text-green-700 border border-green-300"
              : "bg-red-100 text-red-700 border border-red-300"
          }`}
        >
          {message}
        </div>
      )}

      {user ? (
        <>
          {/* معلومات حالية */}
          <div className="mb-6">
            <p>
              <strong>الاسم:</strong> {user.name}
            </p>
            <p>
              <strong>رقم الهاتف:</strong> {user.phone}
            </p>
            <p>
              <strong>الدور:</strong> {user.role}
            </p>
          </div>

          {/* تحديث البيانات */}
          <div className="mb-6">
            <h3 className="font-semibold mb-2">تحديث الملف الشخصي</h3>
            <input
              type="text"
              placeholder="الاسم الجديد"
              value={editData.name || ""}
              onChange={(e) =>
                setEditData({ ...editData, name: e.target.value })
              }
              className="border rounded p-2 w-full mb-2"
            />
            <input
              type="text"
              placeholder="رقم الهاتف الجديد"
              value={editData.phone || ""}
              onChange={(e) =>
                setEditData({ ...editData, phone: e.target.value })
              }
              className="border rounded p-2 w-full mb-2"
            />
            <button
              onClick={handleUpdate}
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              حفظ التغييرات
            </button>
          </div>

          {/* تغيير كلمة السر */}
          <div>
            <h3 className="font-semibold mb-2">تغيير كلمة المرور</h3>
            <input
              type="password"
              placeholder="كلمة المرور القديمة"
              value={passwords.oldPassword}
              onChange={(e) =>
                setPasswords({ ...passwords, oldPassword: e.target.value })
              }
              className="border rounded p-2 w-full mb-2"
            />
            <input
              type="password"
              placeholder="كلمة المرور الجديدة"
              value={passwords.newPassword}
              onChange={(e) =>
                setPasswords({ ...passwords, newPassword: e.target.value })
              }
              className="border rounded p-2 w-full mb-2"
            />
            <button
              onClick={handleChangePassword}
              className="bg-green-600 text-white px-4 py-2 rounded"
            >
              تغيير كلمة المرور
            </button>
          </div>
        </>
      ) : (
        <p>⚠️ لا توجد بيانات للمستخدم</p>
      )}
    </div>
  );
};

export default ProfilePage;
