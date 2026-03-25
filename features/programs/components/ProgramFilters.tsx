"use client";

import React from "react";
import type { ProgramPhase, ProgramStatus } from "@/types";

interface ProgramFiltersProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedPhase: ProgramPhase | "";
  onPhaseChange: (phase: ProgramPhase | "") => void;
  selectedTherapeuticArea: string;
  onTherapeuticAreaChange: (area: string) => void;
  selectedStatus: ProgramStatus | "";
  onStatusChange: (status: ProgramStatus | "") => void;
  therapeuticAreas: string[];
}

export const ProgramFilters: React.FC<ProgramFiltersProps> = ({
  searchQuery,
  onSearchChange,
  selectedPhase,
  onPhaseChange,
  selectedTherapeuticArea,
  onTherapeuticAreaChange,
  selectedStatus,
  onStatusChange,
  therapeuticAreas,
}) => {
  const phases: ProgramPhase[] = ["Phase I", "Phase II", "Phase III", "Approved"];
  const statuses: ProgramStatus[] = [
    "Active",
    "On Hold",
    "Completed",
    "At Risk",
    "Planning",
  ];

  return (
    <section
      className="mb-6 rounded-lg bg-white p-6 shadow-sm"
      aria-label="Program filters"
      role="search"
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <label
            htmlFor="search"
            className="mb-2 block text-sm font-medium text-gray-700"
          >
            Search Programs
          </label>
          <input
            id="search"
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by name..."
            className="w-full rounded-md border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label="Search programs by name"
            aria-describedby="search-description"
          />
          <span id="search-description" className="sr-only">
            Type to search programs by name. Results update automatically.
          </span>
        </div>

        <div>
          <label
            htmlFor="phase"
            className="mb-2 block text-sm font-medium text-gray-700"
          >
            Phase
          </label>
          <select
            id="phase"
            value={selectedPhase}
            onChange={(e) => onPhaseChange(e.target.value as ProgramPhase | "")}
            className="w-full rounded-md border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label="Filter programs by phase"
          >
            <option value="">All Phases</option>
            {phases.map((phase) => (
              <option key={phase} value={phase}>
                {phase}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="therapeuticArea"
            className="mb-2 block text-sm font-medium text-gray-700"
          >
            Therapeutic Area
          </label>
          <select
            id="therapeuticArea"
            value={selectedTherapeuticArea}
            onChange={(e) => onTherapeuticAreaChange(e.target.value)}
            className="w-full rounded-md border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label="Filter programs by therapeutic area"
          >
            <option value="">All Areas</option>
            {therapeuticAreas.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="status"
            className="mb-2 block text-sm font-medium text-gray-700"
          >
            Status
          </label>
          <select
            id="status"
            value={selectedStatus}
            onChange={(e) =>
              onStatusChange(e.target.value as ProgramStatus | "")
            }
            className="w-full rounded-md border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label="Filter programs by status"
          >
            <option value="">All Statuses</option>
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>
      </div>

      {(searchQuery || selectedPhase || selectedTherapeuticArea || selectedStatus) && (
        <div
          className="mt-4 flex items-center gap-2"
          role="status"
          aria-live="polite"
          aria-label="Active filters"
        >
          <span className="text-sm text-gray-600">Active filters:</span>
          {searchQuery && (
            <span className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-800">
              Search: {searchQuery}
              <button
                onClick={() => onSearchChange("")}
                className="ml-1 rounded hover:text-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                aria-label={`Clear search filter: ${searchQuery}`}
                type="button"
              >
                ×
              </button>
            </span>
          )}
          {selectedPhase && (
            <span className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-800">
              Phase: {selectedPhase}
              <button
                onClick={() => onPhaseChange("")}
                className="ml-1 rounded hover:text-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                aria-label={`Clear phase filter: ${selectedPhase}`}
                type="button"
              >
                ×
              </button>
            </span>
          )}
          {selectedTherapeuticArea && (
            <span className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-800">
              Area: {selectedTherapeuticArea}
              <button
                onClick={() => onTherapeuticAreaChange("")}
                className="ml-1 rounded hover:text-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                aria-label={`Clear therapeutic area filter: ${selectedTherapeuticArea}`}
                type="button"
              >
                ×
              </button>
            </span>
          )}
          {selectedStatus && (
            <span className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-800">
              Status: {selectedStatus}
              <button
                onClick={() => onStatusChange("")}
                className="ml-1 rounded hover:text-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                aria-label={`Clear status filter: ${selectedStatus}`}
                type="button"
              >
                ×
              </button>
            </span>
          )}
        </div>
      )}
    </section>
  );
};

