import React, { useEffect, useState } from "react";
import { useMyProfile } from "../../hooks/admin/useSelf";

const MyProfilePage: React.FC = () => {
  const {
    data: profile,
    loading,
    fetchProfile,
    updateProfile,
    changePassword,
  } = useMyProfile();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    fetchProfile().then((me) => {
      if (me) {
        setName(me.name || "");
        setPhone(me.phone || "");
      }
    });
  }, [fetchProfile]);

  const handleUpdate = async () => {
    try {
      const updated = await updateProfile({ name, phone });
      setMessage("✅ تم تحديث البروفايل");
      setName(updated.name);
      setPhone(updated.phone || "");
    } catch (err: any) {
      const serverMsg = err.response?.data?.message || err.message;
      if (serverMsg.includes("Phone already used")) {
        setMessage("❌ رقم الهاتف مستخدم من قبل");
      } else {
        setMessage(`❌ ${serverMsg}`);
      }
    }
  };




  const handleChangePassword = async () => {
    try {
      await changePassword({ oldPassword, newPassword });
      setMessage("✅ تم تغيير كلمة السر");
      setOldPassword("");
      setNewPassword("");
    } catch (err: any) {
      setMessage(err.message);
    }
  };

  if (loading) return <p>جاري تحميل البروفايل...</p>;

  return (
    <div className="p-6">
      <h2 className="text-emerald-600 font-bold text-xl mb-4">الملف الشخصي</h2>

      {message && (
        <div className="mb-4 p-2 bg-yellow-100 text-slate-700 rounded">
          {message}
        </div>
      )}

      <div className="space-y-4 max-w-md">
        <div>
          <label className="block text-slate-700 mb-1">الاسم</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border rounded px-2 py-1 w-full"
          />
        </div>
        <div>
          <label className="block text-slate-700 mb-1">الهاتف</label>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="border rounded px-2 py-1 w-full"
          />
        </div>
        <button
          onClick={handleUpdate}
          className="bg-emerald-500 text-white px-3 py-1 rounded"
        >
          تحديث البروفايل
        </button>
      </div>

      <hr className="my-6" />

      <div className="space-y-4 max-w-md">
        <div>
          <label className="block text-slate-700 mb-1">كلمة السر القديمة</label>
          <input
            type="password"
            value={oldPassword}
            onChange={(e) => setOldPassword(e.target.value)}
            className="border rounded px-2 py-1 w-full"
          />
        </div>
        <div>
          <label className="block text-slate-700 mb-1">كلمة السر الجديدة</label>
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="border rounded px-2 py-1 w-full"
          />
        </div>
        <button
          onClick={handleChangePassword}
          className="bg-blue-500 text-white px-3 py-1 rounded"
        >
          تغيير كلمة السر
        </button>
      </div>
    </div>
  );
};

export default MyProfilePage;
