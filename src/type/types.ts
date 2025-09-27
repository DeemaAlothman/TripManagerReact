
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


// // ===== Reservation =====
// export interface Reservation {
//   id: string | number;
//   tripId: string | number;
//   seatId: number;
//   passengerName: string;
//   phone?: string;
//   boardingPoint?: string;
//   notes?: string;
//   paid?: boolean;
//   amount?: number;
//   createdBy?: string | number;
//   createdAt?: string;
//   updatedAt?: string;
// }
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

  // 🟢 أضفنا هذا:
  seat?: {
    row: number;
    col: number;
    id: number;
  };
}
export interface SecurityLogInput {
  tripId: string;
  reservationId?: string;
  nationalId: string; // ✅ أبقيناه
  firstName: string;
  lastName: string;
  fatherName?: string;
  motherName?: string;
  birthDate?: string;
  issuePlace?: string;
  phone?: string;
  notes?: string;
}

// ===== Passenger input =====
export interface AddPassengerData {
  passengerName: string;
  boardingPoint: string;
  amount: number;
  seatId?: number | null;
}
