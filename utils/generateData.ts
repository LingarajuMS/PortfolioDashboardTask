import {
  generateProgram,
  generateStudies,
  generateMilestones,
} from "./dataGenerator";
import type { Program, Study, Milestone } from "@/types";

const PROGRAM_COUNT = 75;
const MIN_STUDIES_PER_PROGRAM = 2;
const MAX_STUDIES_PER_PROGRAM = 5;
const MIN_MILESTONES_PER_PROGRAM = 4;
const MAX_MILESTONES_PER_PROGRAM = 8;

const randomInt = (min: number, max: number): number =>
  Math.floor(Math.random() * (max - min + 1)) + min;

export interface GeneratedData {
  programs: Program[];
  studies: Study[];
  milestones: Milestone[];
}

export const generateAllData = (): GeneratedData => {
  const programs: Program[] = [];
  const studies: Study[] = [];
  const milestones: Milestone[] = [];

  for (let i = 1; i <= PROGRAM_COUNT; i++) {
    const program = generateProgram(i);
    programs.push(program);

    const studyCount = randomInt(
      MIN_STUDIES_PER_PROGRAM,
      MAX_STUDIES_PER_PROGRAM
    );
    const programStudies = generateStudies(program.id, studyCount);
    studies.push(...programStudies);

    const milestoneCount = randomInt(
      MIN_MILESTONES_PER_PROGRAM,
      MAX_MILESTONES_PER_PROGRAM
    );
    const programMilestones = generateMilestones(program.id, milestoneCount);
    milestones.push(...programMilestones);
  }

  return {
    programs,
    studies,
    milestones,
  };
};

export const syntheticData = generateAllData();

