import React from "react";

const FilterBar = ({ search, setSearch, filter, setFilter }) => {
  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-4 items-center justify-between bg-white/80 backdrop-blur-md border border-gray-200 shadow rounded-xl p-4">
      <input
        type="text"
        placeholder="Search tasks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full sm:w-1/2 px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
      />
      <select
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        className="w-full sm:w-1/4 px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500 bg-white"
      >
        <option value="">All Priorities</option>
        <option value="low">Low Priority</option>
        <option value="medium">Medium Priority</option>
        <option value="high">High Priority</option>
      </select>
    </div>
  );
};

export default FilterBar;
