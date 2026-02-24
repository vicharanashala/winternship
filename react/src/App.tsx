import { useState } from "react";
import SearchResults from "./components/SearchResults";

const App = () => {
  const [query, setQuery] = useState("");

  return (
    <div>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="search"
      />
      <SearchResults query={query} />
    </div>
  );
};

export default App;
