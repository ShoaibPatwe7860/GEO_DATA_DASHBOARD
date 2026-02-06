import React, { useState, useMemo, useEffect } from "react";

function DataTable({ projects, selectedProjectId, onSelectProject }) {
// 1. Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;

// 2. Filtering
  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

// 3. Sorting
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });


  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      const matchesName = p.projectName.toLowerCase().includes(searchText.toLowerCase());
      const matchesStatus = statusFilter ? p.status === statusFilter : true;
      return matchesName && matchesStatus;
    });
  }, [projects, searchText, statusFilter]);


  const sortedProjects = useMemo(() => {
    if (!sortConfig.key) return filteredProjects;

    return [...filteredProjects].sort((a, b) => {
      let aValue = a[sortConfig.key];
      let bValue = b[sortConfig.key];

      // Handle string comparison
      if (typeof aValue === "string") aValue = aValue.toLowerCase();
      if (typeof bValue === "string") bValue = bValue.toLowerCase();

      if (aValue < bValue) return sortConfig.direction === "asc" ? -1 : 1;
      if (aValue > bValue) return sortConfig.direction === "asc" ? 1 : -1;
      return 0;
    });
  }, [filteredProjects, sortConfig]);


  const totalPages = Math.ceil(sortedProjects.length / rowsPerPage);


  const paginatedProjects = useMemo(() => {
    const start = (currentPage - 1) * rowsPerPage;
    const end = start + rowsPerPage;
    return sortedProjects.slice(start, end);
  }, [sortedProjects, currentPage]);


  useEffect(() => {
    if (!selectedProjectId) return;

    const index = sortedProjects.findIndex((p) => p.id === selectedProjectId);
    if (index === -1) return;

    const pageOfSelected = Math.floor(index / rowsPerPage) + 1;
    if (pageOfSelected !== currentPage) setCurrentPage(pageOfSelected);
  }, [selectedProjectId, sortedProjects, currentPage]);


  const handleSort = (key) => {
    setSortConfig((prev) => {
      if (prev.key === key) {
        return { key, direction: prev.direction === "asc" ? "desc" : "asc" };
      } else {
        return { key, direction: "asc" };
      }
    });
  };


  const goToNext = () => setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  const goToPrev = () => setCurrentPage((prev) => Math.max(prev - 1, 1));


  if (!projects || projects.length === 0) return <p className="text-gray-500">No data available</p>;

  return (
    <div className="overflow-auto">

      <div className="flex gap-2 mb-2 items-center">
        <input
          type="text"
          placeholder="Search by Project Name"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          className="border px-2 py-1 rounded"
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border px-2 py-1 rounded"
        >
          <option value="">All Status</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>


      <table className="min-w-full border border-gray-200 text-sm">
        <thead className="bg-gray-100 sticky top-0">
          <tr>
            <th
              className="px-3 py-2 text-left border cursor-pointer"
              onClick={() => handleSort("projectName")}
            >
              Project Name {sortConfig.key === "projectName" ? (sortConfig.direction === "asc" ? "▲" : "▼") : ""}
            </th>
            <th className="px-3 py-2 text-left border">Latitude</th>
            <th className="px-3 py-2 text-left border">Longitude</th>
            <th className="px-3 py-2 text-left border">Status</th>
            <th
              className="px-3 py-2 text-left border cursor-pointer"
              onClick={() => handleSort("lastUpdated")}
            >
              Last Updated {sortConfig.key === "lastUpdated" ? (sortConfig.direction === "asc" ? "▲" : "▼") : ""}
            </th>
          </tr>
        </thead>

        <tbody>
          {paginatedProjects.map((project) => {
            const isSelected = selectedProjectId && selectedProjectId === project.id;

            return (
              <tr
                key={project.id}
                onClick={() => onSelectProject(project.id)}
                className={`cursor-pointer transition ${isSelected ? "bg-blue-100" : "hover:bg-gray-50"}`}
              >
                <td className="px-3 py-2 border">{project.projectName}</td>
                <td className="px-3 py-2 border">{project.latitude}</td>
                <td className="px-3 py-2 border">{project.longitude}</td>
                <td className="px-3 py-2 border">
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium ${
                      project.status === "Active" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                    }`}
                  >
                    {project.status}
                  </span>
                </td>
                <td className="px-3 py-2 border">{project.lastUpdated}</td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <div className="flex justify-center items-center mt-2 gap-2">
        <button
          onClick={goToPrev}
          disabled={currentPage === 1}
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
        >
          Prev
        </button>
        <span>
          Page {currentPage} of {totalPages}
        </span>
        <button
          onClick={goToNext}
          disabled={currentPage === totalPages}
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default DataTable;
