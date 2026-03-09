import { useQuery } from "@tanstack/react-query";
import FlightList from "../components/FlightList";
import { useBookingStore } from "../store/bookingStore";

export function FlightPage() {
  const destination = useBookingStore((s) => s.destination);
  const dates = useBookingStore((s) => s.dates);
  const passengers = useBookingStore((s) => s.passengers);
  const nextStep = useBookingStore((s) => s.nextStep);
  const setCurrentStep = useBookingStore((s) => s.setCurrentStep);
  // react-query

  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["flights", destination, dates],
    queryFn: async () => {
      console.log("API WAS CALLED");
      //api
      await new Promise((res) => setTimeout(res, 2000));

      //response
      return [
        { id: 1, name: `Flight A to ${destination}` },
        { id: 2, name: `Flight B to ${destination}` },
        { id: 3, name: `Flight C to ${destination}` },
      ];
    },
    enabled: !!destination && !!dates,
    staleTime: 1000 * 60 * 2,
  });

  if (isLoading) return <p>Loading flights...</p>;
  if (error) return <p> Error Loading flights...</p>;

  return (
    <div>
      <h2>Flights to {destination}</h2>
      <p>Dates: {dates}</p>
      <p>Passengers: {passengers}</p>

      <FlightList />

      <br />
      <button onClick={nextStep}>Proceed to Payment</button>

      <br />
      <button
        onClick={() => {
          setCurrentStep("search");
        }}
      >
        Go Back
      </button>
      <br />
      <button onClick={() => refetch()}>Manual Refetch</button>
    </div>
  );
}
