import React from "react";
import { Link } from "react-router-dom";
import { MapPin, Users } from "lucide-react";

const dashboardCards = [
  {
    title: "قائمة الرحلات",
    description: "عرض وإدارة جميع الرحلات",
    icon: MapPin,
    link: "/booking/trips",
  },
  {
    title: "إنشاء رحلة جديدة",
    description: "إضافة رحلة جديدة للنظام",
    icon: MapPin,
    link: "/booking/trips/create",
  },
  {
    title: "الحجوزات",
    description: "إدارة حجوزات الركاب",
    icon: Users,
    link: "/booking/reservations",
  },
];

const BookingHome: React.FC = () => {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {dashboardCards.map((card) => {
        const Icon = card.icon;
        return (
          <Link
            to={card.link}
            key={card.title}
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

export default BookingHome;
