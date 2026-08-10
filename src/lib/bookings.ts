export type Booking = {
  id: string;
  trekSlug: string;
  trekName: string;
  departureDate: string;
  guests: number;
  fullName: string;
  email: string;
  phone: string;
  notes: string;
  totalPrice: number;
  currency: string;
  createdAt: string;
  status: "confirmed";
};

const STORAGE_KEY = "trekk-bookings";

function canUseStorage(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function getBookings(): Booking[] {
  if (!canUseStorage()) return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Booking[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveBooking(booking: Booking): void {
  const existing = getBookings();
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify([booking, ...existing]));
  window.dispatchEvent(new Event("trekk-bookings-changed"));
}

export function createBookingId(): string {
  return `TK-${Date.now().toString(36).toUpperCase()}-${Math.random()
    .toString(36)
    .slice(2, 6)
    .toUpperCase()}`;
}
