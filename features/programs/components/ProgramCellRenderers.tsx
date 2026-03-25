"use client";

import React from "react";
import type { ICellRendererParams } from "ag-grid-community";
import type { Program, ProgramPhase, ProgramStatus, RiskLevel } from "@/types";

export const ProgramNameCellRenderer: React.FC<ICellRendererParams<Program>> = React.memo((
  props
) => {
  return (
    <button className="cursor-pointer font-semibold text-blue-600 hover:text-blue-800 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1">
      {props.value}
    </button>
  );
});

export const PhaseCellRenderer: React.FC<ICellRendererParams<Program>> = React.memo((
  props
) => {

  const phase = props.value as ProgramPhase;

  const phaseColors: Record<ProgramPhase, string> = {
    "Phase I": "bg-blue-100 text-blue-800",
    "Phase II": "bg-purple-100 text-purple-800",
    "Phase III": "bg-orange-100 text-orange-800",
    Approved: "bg-green-100 text-green-800",
  };

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${phaseColors[phase]}`}
    >
      {phase}
    </span>
  );
});

export const StatusCellRenderer: React.FC<ICellRendererParams<Program>> = React.memo((
  props
) => {
  const status = props.value as ProgramStatus;

  const statusColors: Record<ProgramStatus, string> = {
    Active: "bg-green-100 text-green-800",
    "On Hold": "bg-yellow-100 text-yellow-800",
    Completed: "bg-gray-100 text-gray-800",
    "At Risk": "bg-red-100 text-red-800",
    Planning: "bg-blue-100 text-blue-800",
  };

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusColors[status]}`}
    >
      {status}
    </span>
  );
});

export const RiskLevelCellRenderer: React.FC<ICellRendererParams<Program>> = React.memo((
  props
) => {
  const riskLevel = props.value as RiskLevel;

  const riskColors: Record<RiskLevel, string> = {
    Low: "bg-green-100 text-green-800",
    Medium: "bg-yellow-100 text-yellow-800",
    High: "bg-orange-100 text-orange-800",
    Critical: "bg-red-100 text-red-800",
  };

  const riskIcons: Record<RiskLevel, string> = {
    Low: "●",
    Medium: "●",
    High: "●",
    Critical: "●",
  };

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${riskColors[riskLevel]}`}
    >
      <span>{riskIcons[riskLevel]}</span>
      {riskLevel}
    </span>
  );
});

export const TherapeuticAreaCellRenderer: React.FC<
  ICellRendererParams<Program>
> = React.memo((props) => {
  return <span className="font-medium text-gray-700">{props.value}</span>;
});

