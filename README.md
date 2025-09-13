# TripManager React Frontend

واجهة مستخدم (Frontend) لتطبيق إدارة الرحلات ("TripManager") مبنية باستخدام **React + TypeScript + Vite**.

---

## 🔍 نظرة عامة

هذا المشروع يُكمل التطبيق الخلفي (Backend) ويتولى:

- عرض الرحلات المتاحة، تفاصيلها، وحالة الحجز.  
- واجهة حجز المقاعد (Seat Map) تفاعلية للمستخدمين (Reservation Officer أو Trip Conductor).  
- إدخال بيانات الركاب، اختيار أماكن الصعود، إدخال حالة الدفع.  
- عرض السجلات والتقارير من الخلفية، مثل رحلة معينة، قائمة الركاب المدفوعين، إلخ.

---

## 🛠️ المتطلبات

- Node.js (v16 أو أحدث)  
- NPM أو Yarn  
- Backend API متوفر (مسارات endpoints مثل `/trips`, `/reservations`, `/security`, الخ)  
- متصفح حديث يدعم JavaScript/TypeScript  

---

## 🚀 خطوات التشغيل محليًا

1. **نسخ المستودع**  
   ```bash
   git clone https://github.com/DeemaAlothman/TripManagerReact.git
   cd TripManagerReact
