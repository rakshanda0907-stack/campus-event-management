
import React from "react";

function SearchBar({
  search,
  setSearch,
  category,
  setCategory
}) {
  return (
    <div className="search-container">

      <input
        type="text"
        placeholder="Search events..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="All">All Categories</option>
        <option value="Technology">Technology</option>
        <option value="Cultural">Cultural</option>
        <option value="Business">Business</option>
      </select>

    </div>
  );
}

export default SearchBar;
