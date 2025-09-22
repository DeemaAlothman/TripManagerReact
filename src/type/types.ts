// // UserRole values
// const UserRole = {
//   Admin: "admin",
//   Booking: "booking",
//   Security: "security",
//   Ops: "ops",
// } as const;
// export type UserRole = (typeof UserRole)[keyof typeof UserRole];

// // TripStatus values
// const TripStatus = {
//   Scheduled: "scheduled",
//   Boarding: "boarding",
//   Departed: "departed",
//   Canceled: "canceled",
//   Completed: "completed",
// } as const;
// export type TripStatus = (typeof TripStatus)[keyof typeof TripStatus];

// // SeatStatus values
// const SeatStatus = {
//   Available: "available",
//   Held: "held",
//   Reserved: "reserved",
//   Blocked: "blocked",
// } as const;
// export type SeatStatus = (typeof SeatStatus)[keyof typeof SeatStatus];

// // Gender values
// const Gender = {
//   Male: "M",
//   Female: "F",
// } as const;
// export type Gender = (typeof Gender)[keyof typeof Gender];

// // ScanMethod values
// const ScanMethod = {
//   Manual: "manual",
//   QR: "qr",
//   NFC: "nfc",
//   Other: "other",
// } as const;
// export type ScanMethod = (typeof ScanMethod)[keyof typeof ScanMethod];

// export interface User {
//   id: string; // BigInt represented as string
//   name: string;
//   phone?: string;
//   role: UserRole;
//   passwordHash?: string;
//   createdAt: string; // DateTime as ISO string
//   updatedAt: string;
//   refreshTokens: string[];
// }

// // export interface BusType {
// //   id: number;
// //   name: string;
// //   seatCountDeclared: number; // عدد المقاعد المعلن
// //   seatCountActual: number; // عدد المقاعد الفعلي
// // }
// export interface BusType {
//   id: number;
//   name: string;
//   seatCount: number;
// }



// export interface Seat {
//   id: number;
//   busTypeId: number;
//   busType?: BusType; // Optional
//   row: number;
//   col: number;
//   number: number; // ✅ رقم المقعد
//   status?: "available" | "blocked" | "reserved" | "held"; // 🟢 لازم تضيفها
// }

// export interface Trip {
//   id: string; // BigInt → string
//   busTypeId: number;
//   busType?: BusType; // Optional
//   departureDt: string; // DateTime
//   originLabel?: string;
//   destinationLabel?: string;
//   durationMinutes?: number;
//   driverName?: string;
//   status: TripStatus;
//   createdBy: string;
//   creator?: User;
//   createdAt: string;
//   updatedAt: string;
//   _count?: { reservations: number };

//   reservations?: Reservation[];
//   tripSeats?: TripSeat[];
//   securityLogs?: SecurityLog[];
// }

// export interface TripSeat {
//   tripId: string; // BigInt
//   seatId: number;
//   trip?: Trip; // Optional
//   seat?: Seat; // Optional
//   status: SeatStatus;
// }

// export interface Reservation {
//   id: string; // BigInt
//   tripId: string; // BigInt
//   trip?: Trip; // Optional
//   seatId: number;
//   seat?: Seat; // Optional
//   row?: number | null; // ✅ أضفناها
//   col?: number | null; // ✅ أضفناها
//   passengerName: string;
//   phone?: string;
//   boardingPoint?: string;
//   notes?: string;
//   paid: boolean;
//   amount: number; // Decimal as number
//   createdBy: string; // BigInt
//   creator?: User; // Optional
//   createdAt: string;
//   updatedAt: string;
// }



// export interface SecurityLog {
//   id: string; // BigInt
//   tripId: string; // BigInt
//   trip?: Trip; // Optional
//   reservationId?: string; // BigInt
//   reservation?: Reservation; // Optional
//   nationalId: string;
//   firstName: string;
//   lastName: string;
//   fatherName?: string;
//   motherName?: string;
//   birthDate?: string; // DateTime
//   gender: Gender;
//   issuePlace?: string;
//   phone?: string;
//   scanMethod: ScanMethod;
//   notes?: string;
//   recordedAt: string; // DateTime
//   recordedBy: string; // BigInt
//   recorder?: User; // Optional
// }

// export interface AuthResponse {
//   user: User;
//   accessToken: string;
//   refreshToken: string;
// }

// export interface Credentials {
//   name: string;
//   password: string;
// }

// export interface PasswordChangeData {
//   oldPassword: string;
//   newPassword: string;
// }
// export interface SeatMapSeat {
//   seatId: number;
//   row: number;
//   col: number;
//   reserved: boolean;
//   reservationId?: string;
//   passengerName?: string;
// }
// // إضافة هذا داخل types/types.ts
// export interface TripPaymentsSummary {
//   tripId: string;
//   totalPaid: number;
//   paidCount: number;
//   unpaidCount: number;
// }
// // داخل types/types.ts
// export interface AddPassengerData {
//   passengerName: string;
//   seatId?: number | null;
// }
// UserRole values
// type/types.ts

// ===== Enums =====
const UserRole = {
  Admin: "admin",
  Booking: "booking",
  Security: "security",
  Ops: "ops",
} as const;
export type UserRole = (typeof UserRole)[keyof typeof UserRole];

const TripStatus = {
  Scheduled: "scheduled",
  Boarding: "boarding",
  Departed: "departed",
  Canceled: "canceled",
  Completed: "completed",
} as const;
export type TripStatus = (typeof TripStatus)[keyof typeof TripStatus];

const SeatStatus = {
  Available: "available",
  Held: "held",
  Reserved: "reserved",
  Blocked: "blocked",
} as const;
export type SeatStatus = (typeof SeatStatus)[keyof typeof SeatStatus];

const Gender = {
  Male: "M",
  Female: "F",
} as const;
export type Gender = (typeof Gender)[keyof typeof Gender];

const ScanMethod = {
  Manual: "manual",
  QR: "qr",
  NFC: "nfc",
  Other: "other",
} as const;
export type ScanMethod = (typeof ScanMethod)[keyof typeof ScanMethod];

// ===== Models =====
export interface User {
  id: string | number;
  name: string;
  phone?: string;
  role: UserRole;
  passwordHash?: string;
  createdAt: string;
  updatedAt: string;
  refreshTokens: string[];
}

export interface BusType {
  id: number;
  name: string;
  seatCount: number;

  // تخطيط الباص
  rows?: number;
  leftSeats?: number;
  rightSeats?: number;
  lastRowSeats?: number;
}

export interface Seat {
  id: number;
  busTypeId: number;
  busType?: BusType;
  row: number;
  col: number;
  number?: number;
  status: SeatStatus;
}

export interface Trip {
  id: string | number;
  busTypeId: number;
  busType?: BusType;
  departureDt: string;
  originLabel?: string;
  destinationLabel?: string;
  durationMinutes?: number;
  driverName?: string;
  status: TripStatus;
  createdBy: string | number;
  creator?: User;
  createdAt: string;
  updatedAt: string;
}

export interface SeatMapItem {
  seatId: number;
  row: number;
  col: number;
  number?: number; // 🟢 رقم المقعد (اختياري)
  status: "available" | "blocked" | "reserved" | "held"; // 🟢 حالة المقعد
  reservationId?: string;
  passengerName?: string;
}


export interface SeatMap {
  tripId: string;
  busTypeId: number;
  layout: {
    rows: number;
    leftSeats: number;
    rightSeats: number;
    lastRowSeats: number;
  };
  seats: SeatMapItem[];
}


// ===== Reservation =====
export interface Reservation {
  id: string | number;
  tripId: string | number;
  seatId: number;
  passengerName: string;
  phone?: string;
  boardingPoint?: string;
  notes?: string;
  paid?: boolean;
  amount?: number;
  createdBy?: string | number;
  createdAt?: string;
  updatedAt?: string;
}

// ===== Passenger input =====
export interface AddPassengerData {
  passengerName: string;
  seatId?: number | null;
}
