import { useContext } from "react";
import { AppContext } from "../AppContext";
interface PriceCellProps {
  price: number;
  //   currency: Currency;
}

const PriceCell = ({ price }: PriceCellProps) => {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error("AppContext must be used within Provider");
  }

  const { currency } = context;

  return (
    <span>
      {currency} {price}
    </span>
  );
};

export default PriceCell;
