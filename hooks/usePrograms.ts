"use client";

import useSWR from "swr";
import { useState, useMemo, useEffect } from "react";
import { getPrograms, getTherapeuticAreas } from "@/services/api/mockApi";
import type { ProgramFilters, ProgramPhase, ProgramStatus } from "@/types";

export const usePrograms = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState("");
  const [selectedPhase, setSelectedPhase] = useState<ProgramPhase | "">("");
  const [selectedTherapeuticArea, setSelectedTherapeuticArea] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<ProgramStatus | "">("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchQuery(searchQuery);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const filters: ProgramFilters = useMemo(
    () => ({
      searchQuery: debouncedSearchQuery || undefined,
      phase: selectedPhase || undefined,
      therapeuticArea: selectedTherapeuticArea || undefined,
      status: selectedStatus || undefined,
    }),
    [debouncedSearchQuery, selectedPhase, selectedTherapeuticArea, selectedStatus]
  );

  const {
    data: programs,
    error,
    isLoading,
    mutate,
  } = useSWR(
    ["programs", filters],
    () => getPrograms(filters),
    {
      revalidateOnFocus: false,
      dedupingInterval: 5000,
    }
  );

  const { data: therapeuticAreas } = useSWR(
    "therapeutic-areas",
    getTherapeuticAreas,
    {
      revalidateOnFocus: false,
    }
  );

  return {
    programs: programs || [],
    therapeuticAreas: therapeuticAreas || [],
    isLoading,
    error,
    mutate,
    searchQuery,
    setSearchQuery,
    selectedPhase,
    setSelectedPhase,
    selectedTherapeuticArea,
    setSelectedTherapeuticArea,
    selectedStatus,
    setSelectedStatus,
  };
};

