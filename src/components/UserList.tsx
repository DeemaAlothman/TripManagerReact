// src/components/UserList.tsx

import React, { useEffect } from "react";
import { useListUsers } from "../hooks/admin/useUserService";

const UserList: React.FC = () => {
  const { listUsers, data, loading, error } = useListUsers();

  useEffect(() => {
    listUsers({ page: 1, pageSize: 25 });
  }, [listUsers]);

  if (loading) return <div>جاري التحميل...</div>;
  if (error) return <div>خطأ: {error}</div>;

  return (
    <div>
      <h2>قائمة المستخدمين</h2>
      {data && (
        <>
          <p>إجمالي المستخدمين: {data.total}</p>
          <ul>
            {data.items.map((user) => (
              <li key={user.id}>
                {user.name} - {user.role} {user.phone && `(${user.phone})`}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
};

export default UserList;
