"use client";

import React, { useState, useCallback } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { DataGrid } from "@/components/ui/DataGrid";
import { ProgramFilters } from "@/features/programs/components/ProgramFilters";
import { programColumnDefs } from "@/features/programs/config/columnDefs";
import { usePrograms } from "@/hooks/usePrograms";
import { useProgramDetails } from "@/hooks/useProgramDetails";
import type { Program } from "@/types";

const SidePanel = dynamic(
  () => import("@/components/ui/SidePanel").then((mod) => ({ default: mod.SidePanel })),
  {
    loading: () => null,
    ssr: false,
  }
);

const ProgramPreview = dynamic(
  () => import("@/features/programs/components/ProgramPreview").then((mod) => ({ default: mod.ProgramPreview })),
  {
    loading: () => (
      <div className="flex h-full items-center justify-center">
        <div className="text-sm text-gray-500">Loading...</div>
      </div>
    ),
    ssr: false,
  }
);

export default function ProgramsPage() {
  const router = useRouter();
  const {
    programs,
    therapeuticAreas,
    isLoading,
    searchQuery,
    setSearchQuery,
    selectedPhase,
    setSelectedPhase,
    selectedTherapeuticArea,
    setSelectedTherapeuticArea,
    selectedStatus,
    setSelectedStatus,
  } = usePrograms();

  const [selectedProgramId, setSelectedProgramId] = useState<string | null>(null);
  const [isPanelOpen, setIsPanelOpen] = useState(false);

  const { program: selectedProgramDetails, isLoading: isLoadingDetails } =
    useProgramDetails(selectedProgramId);

  const handleRowClick = useCallback((program: Program) => {
    setSelectedProgramId(program.id);
    setIsPanelOpen(true);
  }, []);

  const handlePanelClose = useCallback(() => {
    setIsPanelOpen(false);
    setTimeout(() => setSelectedProgramId(null), 300);
  }, []);

  const handleCellClick = useCallback(
    (program: Program, field: string) => {
      if (field === "name") {
        router.push(`/program/${program.id}`);
      }
    },
    [router]
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-white focus:shadow-lg"
      >
        Skip to main content
      </a>

      <header className="border-b border-gray-200 bg-white" role="banner">
        <div className="mx-auto max-w-[1600px] px-8 py-6">
          <h1 className="text-3xl font-bold text-gray-900">
            Portfolio Dashboard
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            Manage and track clinical development programs
          </p>
        </div>
      </header>

      <main
        id="main-content"
        className="mx-auto max-w-[1600px] px-8 py-6"
        role="main"
        aria-label="Programs dashboard"
      >
        <ProgramFilters
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedPhase={selectedPhase}
          onPhaseChange={setSelectedPhase}
          selectedTherapeuticArea={selectedTherapeuticArea}
          onTherapeuticAreaChange={setSelectedTherapeuticArea}
          selectedStatus={selectedStatus}
          onStatusChange={setSelectedStatus}
          therapeuticAreas={therapeuticAreas}
        />

        <div
          className="mb-4 flex items-center justify-between"
          role="status"
          aria-live="polite"
          aria-atomic="true"
        >
          <p className="text-sm text-gray-600">
            {isLoading ? (
              "Loading programs..."
            ) : (
              <>
                Showing <span className="font-semibold">{programs.length}</span>{" "}
                program{programs.length !== 1 ? "s" : ""}
              </>
            )}
          </p>
        </div>


        <section
          className="rounded-lg bg-white shadow-sm"
          style={{ height: "600px" }}
          aria-label="Programs table"
        >
          {programs.length === 0 && !isLoading ? (
            <div className="flex h-full items-center justify-center">
              <p className="text-gray-500">No programs found</p>
            </div>
          ) : (
            <DataGrid<Program>
              rowData={programs}
              columnDefs={programColumnDefs}
              loading={isLoading}
              onRowClicked={handleRowClick}
              onCellClicked={handleCellClick}
            />
          )}
        </section>

        <aside
          className="mt-4 rounded-lg bg-blue-50 p-4"
          aria-label="Usage instructions"
        >
          <h3 className="mb-2 text-sm font-semibold text-blue-900">
            💡 How to use:
          </h3>
          <ul className="space-y-1 text-sm text-blue-800">
            <li>• Click on a <strong>program name</strong> to view full details</li>
            <li>• Click on a <strong>row</strong> to open quick preview panel</li>
            <li>• Use filters above to narrow down results</li>
            <li>• Click column headers to sort</li>
            <li>• Press <kbd className="rounded bg-blue-100 px-1 font-mono text-xs">Tab</kbd> to navigate between interactive elements</li>
          </ul>
        </aside>
      </main>

      <SidePanel
        isOpen={isPanelOpen}
        onClose={handlePanelClose}
        title={selectedProgramDetails?.name || "Program Details"}
      >
        {isLoadingDetails ? (
          <div className="flex h-64 items-center justify-center">
            <div className="text-center">
              <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-blue-600"></div>
              <p className="mt-4 text-sm text-gray-600">Loading program details...</p>
            </div>
          </div>
        ) : selectedProgramDetails ? (
          <ProgramPreview program={selectedProgramDetails} />
        ) : (
          <div className="flex h-64 items-center justify-center">
            <p className="text-sm text-gray-500">No program selected</p>
          </div>
        )}
      </SidePanel>
    </div>
  );
}

