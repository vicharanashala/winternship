import PriceCell from "./PriceCell";

interface AssetRowProps {
  name: string;
  price: number;
  //   currency: Currency;
}

const AssetRow = ({ name, price }: AssetRowProps) => {
  return (
    <tr>
      <td>{name}</td>
      <td>
        <PriceCell price={price} />
      </td>
    </tr>
  );
};

export default AssetRow;
