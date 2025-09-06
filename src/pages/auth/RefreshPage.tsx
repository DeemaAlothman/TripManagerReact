import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const RefreshPage: React.FC = () => {
  const { refresh, loading, error } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    refresh().then(() => navigate("/admin"));
  }, [refresh, navigate]);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md text-center">
        <h2 className="text-2xl font-bold mb-4">Refreshing Token</h2>
        {loading && <p>Refreshing...</p>}
        {error && <p className="text-red-500">{error}</p>}
      </div>
    </div>
  );
};

export default RefreshPage;
