import { useBookingStore } from "../store/bookingStore";

function SearchPage() {
  const destination = useBookingStore((s) => s.destination);
  const setDestination = useBookingStore((s) => s.setDestination);

  const date = useBookingStore((s) => s.dates);
  const setDate = useBookingStore((s) => s.setDates);

  const passengers = useBookingStore((s) => s.passengers);
  const setPassengers = useBookingStore((s) => s.addPassenger);

  const nextStep = useBookingStore((s) => s.nextStep);

  return (
    <div>
      <h2>Search Flights</h2>

      <input
        placeholder="Destination"
        value={destination}
        onChange={(e) => setDestination(e.target.value)}
      />

      <br />

      <input
        placeholder="Dates"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <br />

      <p>Passengers: {passengers}</p>
      <button onClick={() => setPassengers()}>Add Passenger</button>

      <br />

      <button onClick={nextStep}>Search Flights</button>
    </div>
  );
}

export default SearchPage;
