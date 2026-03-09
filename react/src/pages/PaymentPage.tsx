import { useBookingStore } from "../store/bookingStore";

export function PaymentPage() {
  const destination = useBookingStore((s) => s.destination);
  const dates = useBookingStore((s) => s.dates);
  const passengers = useBookingStore((s) => s.passengers);

  const resetBooking = useBookingStore((s) => s.resetBooking);

  return (
    <div>
      <h2>Payment</h2>

      <p>Destination: {destination}</p>
      <p>Dates: {dates}</p>
      <p>Passengers: {passengers}</p>

      <br />

      <button onClick={resetBooking}>Complete Booking</button>
    </div>
  );
}
