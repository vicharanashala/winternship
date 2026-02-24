import { useState } from "react";
import TradingLayout from "./components/TradingLayout";
import type { Currency } from "./AppContext";
import { AppContext } from "./AppContext";

const App = () => {
  const [currency, setCurrency] = useState<Currency>("EUR");
  return (
    <>
      <h1>Currency:{currency}</h1>
      <AppContext.Provider value={{ currency }}>
        <TradingLayout />
      </AppContext.Provider>
    </>
  );
};

export default App;
