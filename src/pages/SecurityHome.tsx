import React from "react";
import { Shield, PlusCircle, FileText } from "lucide-react";
import { Link } from "react-router-dom";

const dashboardCards = [
  {
    title: "السجلات الأمنية",
    description: "عرض جميع السجلات والتحقق من بيانات الركاب",
    icon: Shield,
    path: "/security/logs",
  },
  {
    title: "إنشاء سجل جديد",
    description: "إضافة سجل تحقق هوية يدويًا",
    icon: PlusCircle,
    path: "/security/logs/create",
  },
  {
    title: "تقارير أمنية",
    description: "عرض ملخص السجلات حسب الرحلة أو التاريخ",
    icon: FileText,
    path: "/security/reports", // ممكن نضيفها لاحقًا
  },
];

const SecurityHome: React.FC = () => {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {dashboardCards.map((card) => {
        const Icon = card.icon;
        return (
          <Link
            key={card.title}
            to={card.path}
            className="p-5 border rounded-xl shadow-sm bg-gradient-to-br from-white to-slate-50 hover:shadow-md transition block"
          >
            <div className="flex items-center mb-3">
              <div className="w-10 h-10 bg-emerald-100 text-emerald-600 flex items-center justify-center rounded-lg">
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="mr-3 text-lg font-semibold text-slate-800">
                {card.title}
              </h3>
            </div>
            <p className="text-slate-600 text-sm">{card.description}</p>
          </Link>
        );
      })}
    </div>
  );
};

export default SecurityHome;
