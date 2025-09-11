import React from "react";
import { Shield, PlusCircle, FileText, User } from "lucide-react";

const dashboardCards = [
  {
    title: "ملفي الشخصي",
    description: "إدارة معلوماتك الشخصية وتغيير كلمة المرور",
    icon: User,
  },
  {
    title: "السجلات الأمنية",
    description: "عرض جميع السجلات والتحقق من بيانات الركاب",
    icon: Shield,
  },
  {
    title: "إنشاء سجل جديد",
    description: "إضافة سجل تحقق هوية يدويًا",
    icon: PlusCircle,
  },
  {
    title: "تقارير أمنية",
    description: "عرض ملخص السجلات حسب الرحلة أو التاريخ",
    icon: FileText,
  },
];

const SecurityHome: React.FC = () => {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {dashboardCards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.title}
            className="p-5 border rounded-xl shadow-sm bg-gradient-to-br from-white to-slate-50 hover:shadow-md transition"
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
          </div>
        );
      })}
    </div>
  );
};

export default SecurityHome;
