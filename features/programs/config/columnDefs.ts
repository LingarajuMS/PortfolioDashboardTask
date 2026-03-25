import type { ColDef } from "ag-grid-community";
import type { Program } from "@/types";
import {
  ProgramNameCellRenderer,
  TherapeuticAreaCellRenderer,
  PhaseCellRenderer,
  StatusCellRenderer,
  RiskLevelCellRenderer,
} from "../components/ProgramCellRenderers";

export const programColumnDefs: ColDef<Program>[] = [
  {
    field: "name",
    headerName: "Program Name",
    flex: 1,
    minWidth: 140,
    pinned: "left",
    cellRenderer: ProgramNameCellRenderer,
    sortable: true,
    filter: "agTextColumnFilter",
    filterParams: {
      filterOptions: ["contains", "startsWith", "endsWith"],
      defaultOption: "contains",
    },
  },
  {
    field: "therapeuticArea",
    headerName: "Therapeutic Area",
    flex: 1,
    minWidth: 180,
    cellRenderer: TherapeuticAreaCellRenderer,
    sortable: true,
    filter: "agSetColumnFilter",
  },
  {
    field: "phase",
    headerName: "Phase",
    width: 130,
    cellRenderer: PhaseCellRenderer,
    sortable: true,
    filter: "agSetColumnFilter",
  },
  {
    field: "status",
    headerName: "Status",
    width: 140,
    cellRenderer: StatusCellRenderer,
    sortable: true,
    filter: "agSetColumnFilter",
  },
  {
    field: "riskLevel",
    headerName: "Risk Level",
    width: 140,
    cellRenderer: RiskLevelCellRenderer,
    sortable: true,
    filter: "agSetColumnFilter",
  },
  {
    field: "startDate",
    headerName: "Start Date",
    width: 130,
    sortable: true,
    filter: "agDateColumnFilter",
    valueFormatter: (params) => {
      if (!params.value) return "";
      return new Date(params.value).toLocaleDateString();
    },
  },
  {
    field: "endDate",
    headerName: "End Date",
    width: 130,
    sortable: true,
    filter: "agDateColumnFilter",
    valueFormatter: (params) => {
      if (!params.value) return "";
      return new Date(params.value).toLocaleDateString();
    },
  },
  {
    field: "lastUpdated",
    headerName: "Last Updated",
    flex: 1,
    minWidth: 140,
    sortable: true,
    filter: "agDateColumnFilter",
    valueFormatter: (params) => {
      if (!params.value) return "";
      return new Date(params.value).toLocaleDateString();
    },
  },
];

