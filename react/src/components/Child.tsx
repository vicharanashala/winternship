import React from "react";

type Props = {
  onClick: () => void;
};

const Child = ({ onClick }: Props) => {
  console.log("Child rendered");

  return (
    <div>
      <button onClick={onClick}>Click here</button>
    </div>
  );
};

export default React.memo(Child);
