import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
// https://api.github.com/search/repositories?q=

async function fetchRepos(query: string) {
  const res = await fetch(
    `https://api.github.com/search/repositories?q=${query}`,
  );
  if (!res.ok) throw new Error("Error");

  return res.json();
}

const RepoSearch = () => {
  const [search, setSearch] = useState("react");

  const { data, isLoading, error } = useQuery({
    queryKey: ["repos", search],
    queryFn: () => fetchRepos(search),
    staleTime: 1000 * 60 * 2,
  });

  const repos = data?.items ?? [];

  return (
    <div>
      <h2>Search Github repos</h2>
      <input value={search} onChange={(e) => setSearch(e.target.value)} />
      {isLoading && <p>Loading repos...</p>}
      {error && <p>Error while Loading repos...</p>}
      <ul>
        {repos.slice(0, 5).map((repo: any) => (
          <li key={repo.id}>
            {repo.name} ⭐️ {repo.stargazers_count}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RepoSearch;
