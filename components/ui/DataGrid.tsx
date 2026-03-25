"use client";

import React, { useMemo } from "react";
import { AgGridReact } from "ag-grid-react";
import type { ColDef, GridOptions } from "ag-grid-community";
import { ModuleRegistry, AllCommunityModule, themeQuartz } from "ag-grid-community";

ModuleRegistry.registerModules([AllCommunityModule]);

const myTheme = themeQuartz.withParams({
  accentColor: "#3b82f6",
  backgroundColor: "#ffffff",
  borderColor: "#e5e7eb",
  browserColorScheme: "light",
  chromeBackgroundColor: "#f9fafb",
  fontFamily: "inherit",
  fontSize: 14,
  foregroundColor: "#111827",
  headerBackgroundColor: "#f9fafb",
  headerFontSize: 14,
  headerFontWeight: 600,
  headerTextColor: "#374151",
  oddRowBackgroundColor: "#ffffff",
  rowBorder: true,
  spacing: 8,
});

export interface DataGridProps<T> {
  rowData: T[];
  columnDefs: ColDef<T>[];
  loading?: boolean;
  onRowClicked?: (data: T) => void;
  onCellClicked?: (data: T, field: string) => void;
  gridOptions?: GridOptions<T>;
  className?: string;
}

export function DataGrid<T>({
  rowData,
  columnDefs,
  loading = false,
  onRowClicked,
  onCellClicked,
  gridOptions,
  className = "",
}: DataGridProps<T>) {
  const cellClickedRef = React.useRef(false);

  const defaultGridOptions: GridOptions<T> = useMemo(
    () => ({
      pagination: true,
      paginationPageSize: 20,
      paginationPageSizeSelector: [10, 20, 50, 100],
      sortingOrder: ["asc", "desc", null],
      rowSelection: "single",
      animateRows: true,
      enableCellTextSelection: true,
      rowBuffer: 10,
      debounceVerticalScrollbar: true,
      suppressAnimationFrame: false,
      cacheBlockSize: 20,
      suppressColumnVirtualisation: false,
      enableBrowserTooltips: true,
      suppressMenuHide: false,
      ensureDomOrder: true,
      overlayLoadingTemplate: '<span class="ag-overlay-loading-center">Loading...</span>',
      overlayNoRowsTemplate: '<span class="ag-overlay-loading-center">No data to display</span>',
      onCellClicked: (event) => {
        if (onCellClicked && event.data && event.colDef.field) {
          if (event.colDef.field === 'name') {
            cellClickedRef.current = true;
            setTimeout(() => {
              cellClickedRef.current = false;
            }, 0);
          }
          onCellClicked(event.data, event.colDef.field);
        }
      },
      onRowClicked: (event) => {
        if (cellClickedRef.current) {
          return;
        }
        if (onRowClicked && event.data) {
          onRowClicked(event.data);
        }
      },
      ...gridOptions,
    }),
    [onRowClicked, onCellClicked, gridOptions]
  );

  const enhancedColumnDefs = useMemo(
    () =>
      columnDefs.map((col) => ({
        sortable: true,
        filter: true,
        resizable: true,
        ...col,
      })),
    [columnDefs]
  );

  return (
    <div
      className={className}
      style={{ width: "100%", height: "100%" }}
    >
      <AgGridReact<T>
        rowData={rowData}
        columnDefs={enhancedColumnDefs}
        gridOptions={defaultGridOptions}
        loading={loading}
        theme={myTheme}
      />
    </div>
  );
}

