import { useBookingStore } from "../store/bookingStore";

type Props = {
  flightName: string;
};

function FlightCard({ flightName }: Props) {
  const destination = useBookingStore((s) => s.destination);

  return (
    <div style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
      <h4>{flightName}</h4>
      <p>Destination: {destination}</p>
    </div>
  );
}

export default FlightCard;
