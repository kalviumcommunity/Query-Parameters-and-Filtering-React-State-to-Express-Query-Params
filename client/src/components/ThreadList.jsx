
import { useState } from "react";
import {
  useQuery,
  keepPreviousData,
} from "@tanstack/react-query";

import { getThreads } from "../services/threads.service";
import { useDebounce } from "../hooks/useDebounce";

import SearchBar from "./SearchBar";
import SortDropdown from "./SortDropdown";

function ThreadList() {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");

  const debouncedSearch = useDebounce(search, 300);

  const {
    data: threads,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["threads", { search: debouncedSearch, sort }],

    queryFn: ({ queryKey }) => getThreads(queryKey[1]),

    placeholderData: keepPreviousData,
  });

  if (isLoading) {
    return <p>Loading threads...</p>;
  }

  if (isError) {
    return <p>Error: {error.message}</p>;
  }

  return (
    <div>
      <h1>Threads</h1>

      <SearchBar
        value={search}
        onChange={setSearch}
      />

      <SortDropdown
        value={sort}
        onChange={setSort}
      />

      <div>
        {threads && threads.length > 0 ? (
          threads.map((thread) => (
            <div key={thread.id}>
              <h3>{thread.title}</h3>
            </div>
          ))
        ) : (
          <p>No threads found.</p>
        )}
      </div>
    </div>
  );
}

export default ThreadList;
