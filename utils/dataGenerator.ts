import type {
  Program,
  Study,
  Milestone,
  ProgramPhase,
  ProgramStatus,
  StudyStatus,
  RiskLevel,
} from "@/types";

const therapeuticAreas = [
  "Oncology",
  "Cardiology",
  "Neurology",
  "Immunology",
  "Infectious Disease",
  "Rare Disease",
  "Metabolic Disorders",
  "Respiratory",
  "Dermatology",
  "Ophthalmology",
];

const programPrefixes = [
  "ONCO",
  "CARDIO",
  "NEURO",
  "IMMUNO",
  "INFECT",
  "RARE",
  "METAB",
  "RESP",
  "DERM",
  "OPHTHAL",
];

const phases: ProgramPhase[] = ["Phase I", "Phase II", "Phase III", "Approved"];
const statuses: ProgramStatus[] = [
  "Active",
  "On Hold",
  "Completed",
  "At Risk",
  "Planning",
];
const studyStatuses: StudyStatus[] = [
  "Enrolling",
  "Active",
  "Completed",
  "On Hold",
  "Planned",
];
const riskLevels: RiskLevel[] = ["Low", "Medium", "High", "Critical"];

const randomItem = <T,>(arr: T[]): T =>
  arr[Math.floor(Math.random() * arr.length)];

const randomDate = (start: Date, end: Date): string => {
  const date = new Date(
    start.getTime() + Math.random() * (end.getTime() - start.getTime())
  );
  return date.toISOString().split("T")[0];
};
const randomInt = (min: number, max: number): number =>
  Math.floor(Math.random() * (max - min + 1)) + min;

export const generateProgram = (index: number): Program => {
  const therapeuticArea = randomItem(therapeuticAreas);
  const prefix = programPrefixes[therapeuticAreas.indexOf(therapeuticArea)];
  const phase = randomItem(phases);
  const status = randomItem(statuses);
  const riskLevel = randomItem(riskLevels);

  const startDate = randomDate(new Date(2020, 0, 1), new Date(2024, 0, 1));
  const endDate = randomDate(new Date(2024, 6, 1), new Date(2028, 11, 31));
  const lastUpdated = randomDate(new Date(2024, 0, 1), new Date());

  return {
    id: `prog-${String(index).padStart(4, "0")}`,
    name: `${prefix}-${String(index).padStart(3, "0")}`,
    therapeuticArea,
    phase,
    status,
    riskLevel,
    startDate,
    endDate,
    lastUpdated,
    description: `${therapeuticArea} program in ${phase} focusing on innovative treatment approaches.`,
  };
};

export const generateStudies = (
  programId: string,
  count: number
): Study[] => {
  return Array.from({ length: count }, (_, i) => {
    const enrollmentTarget = randomInt(50, 500);
    const enrollmentActual = randomInt(0, enrollmentTarget + 50);
    const status = randomItem(studyStatuses);

    return {
      id: `${programId}-study-${i + 1}`,
      programId,
      name: `Study ${i + 1}`,
      enrollmentTarget,
      enrollmentActual,
      status,
      startDate: randomDate(new Date(2021, 0, 1), new Date(2024, 0, 1)),
      estimatedCompletionDate: randomDate(
        new Date(2025, 0, 1),
        new Date(2027, 11, 31)
      ),
    };
  });
};

export const generateMilestones = (
  programId: string,
  count: number
): Milestone[] => {
  const milestoneTypes = [
    "IND Submission",
    "First Patient Enrolled",
    "Interim Analysis",
    "Final Data Collection",
    "Regulatory Submission",
    "FDA Review",
    "Market Authorization",
    "Protocol Amendment",
  ];

  return Array.from({ length: count }, (_, i) => {
    const completed = Math.random() > 0.4;
    const dueDate = randomDate(new Date(2023, 0, 1), new Date(2027, 11, 31));

    return {
      id: `${programId}-milestone-${i + 1}`,
      programId,
      title: randomItem(milestoneTypes),
      description: `Key milestone for program ${programId}`,
      dueDate,
      completed,
      completedDate: completed
        ? randomDate(new Date(2023, 0, 1), new Date())
        : undefined,
    };
  });
};

