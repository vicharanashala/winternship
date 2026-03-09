import { useMemo } from "react";
type Props = {
  restaurants: {
    id: number;
    name: string;
    price: number;
    rating: number;
  }[];

  filters: {
    price: number;
    rating: number;
  };
};

const RestaurantList = ({ restaurants, filters }: Props) => {
  const filteredRes = useMemo(() => {
    console.log("Filter running");
    return restaurants.filter((r) => {
      return r.price <= filters.price && r.rating >= filters.rating;
    });
  }, [restaurants, filters]);

  return (
    <div>
      {filteredRes.map((r: any) => (
        <p key={r.id}>{r.name}</p>
      ))}
    </div>
  );
};

export default RestaurantList;
