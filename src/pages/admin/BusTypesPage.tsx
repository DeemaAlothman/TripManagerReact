import React from "react";
import BusTypesManager from "../../components/BusTypesManager";

const BusTypesPage: React.FC = () => {
  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4 text-emerald-600">
        Bus Types & Seat Maps
      </h1>
      <BusTypesManager />
    </div>
  );
};

export default BusTypesPage;
