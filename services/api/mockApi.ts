import type {
  Program,
  Study,
  Milestone,
  ProgramWithDetails,
  ProgramFilters,
} from "@/types";

import programsData from "@/data/programs.json";
import studiesData from "@/data/studies.json";
import milestonesData from "@/data/milestones.json";

const STORAGE_KEYS = {
  PROGRAMS: "portfolio_programs",
  STUDIES: "portfolio_studies",
  MILESTONES: "portfolio_milestones",
};

const getStoredData = <T>(key: string, fallback: T[]): T[] => {
  if (typeof window === "undefined") return fallback;

  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch (error) {
    console.error(`Error reading from localStorage: ${key}`, error);
    return fallback;
  }
};

const saveToStorage = <T>(key: string, data: T[]): void => {
  if (typeof window === "undefined") return;

  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error(`Error saving to localStorage: ${key}`, error);
  }
};

const delay = (ms: number = 300) =>
  new Promise((resolve) => setTimeout(resolve, ms));

export const getPrograms = async (
  filters?: ProgramFilters
): Promise<Program[]> => {
  await delay();

  let programs = getStoredData<Program>(
    STORAGE_KEYS.PROGRAMS,
    programsData as Program[]
  );

  if (filters) {
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      programs = programs.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.therapeuticArea.toLowerCase().includes(query)
      );
    }

    if (filters.phase) {
      programs = programs.filter((p) => p.phase === filters.phase);
    }

    if (filters.therapeuticArea) {
      programs = programs.filter(
        (p) => p.therapeuticArea === filters.therapeuticArea
      );
    }

    if (filters.status) {
      programs = programs.filter((p) => p.status === filters.status);
    }
  }

  return programs;
};

export const getProgramById = async (
  id: string
): Promise<Program | undefined> => {
  await delay();

  const programs = getStoredData<Program>(
    STORAGE_KEYS.PROGRAMS,
    programsData as Program[]
  );
  return programs.find((p) => p.id === id);
};

export const getProgramWithDetails = async (
  id: string
): Promise<ProgramWithDetails | undefined> => {
  await delay();

  const program = await getProgramById(id);
  if (!program) return undefined;

  const studies = getStoredData<Study>(
    STORAGE_KEYS.STUDIES,
    studiesData as Study[]
  ).filter((s) => s.programId === id);

  const milestones = getStoredData<Milestone>(
    STORAGE_KEYS.MILESTONES,
    milestonesData as Milestone[]
  ).filter((m) => m.programId === id);

  return {
    ...program,
    studies,
    milestones,
  };
};

export const updateProgram = async (
  id: string,
  updates: Partial<Program>
): Promise<Program> => {
  await delay();

  const programs = getStoredData<Program>(
    STORAGE_KEYS.PROGRAMS,
    programsData as Program[]
  );

  const index = programs.findIndex((p) => p.id === id);
  if (index === -1) {
    throw new Error(`Program with id ${id} not found`);
  }

  const updatedProgram = {
    ...programs[index],
    ...updates,
    lastUpdated: new Date().toISOString().split("T")[0],
  };

  programs[index] = updatedProgram;
  saveToStorage(STORAGE_KEYS.PROGRAMS, programs);

  return updatedProgram;
};

export const resetData = (): void => {
  if (typeof window === "undefined") return;

  localStorage.removeItem(STORAGE_KEYS.PROGRAMS);
  localStorage.removeItem(STORAGE_KEYS.STUDIES);
  localStorage.removeItem(STORAGE_KEYS.MILESTONES);
};

export const getTherapeuticAreas = async (): Promise<string[]> => {
  const programs = await getPrograms();
  const areas = new Set(programs.map((p) => p.therapeuticArea));
  return Array.from(areas).sort();
};

