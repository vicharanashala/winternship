import AssetRow from "./AssetRow";

// interface AssetTableProps {
//   currency: Currency;
// }

const AssetTable = () => {
  const assets = [
    { id: 1, name: "Apple", price: 180 },
    { id: 2, name: "Tesla", price: 250 },
  ];

  return (
    <table>
      <tbody>
        {assets.map((asset) => (
          <AssetRow key={asset.id} name={asset.name} price={asset.price} />
        ))}
      </tbody>
    </table>
  );
};

export default AssetTable;
