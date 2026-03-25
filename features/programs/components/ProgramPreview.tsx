"use client";

import React from "react";
import { useRouter } from "next/navigation";
import type { ProgramWithDetails } from "@/types";
import {
  PhaseCellRenderer,
  StatusCellRenderer,
  RiskLevelCellRenderer,
} from "./ProgramCellRenderers";

interface ProgramPreviewProps {
  program: ProgramWithDetails;
}

export const ProgramPreview: React.FC<ProgramPreviewProps> = ({ program }) => {
  const router = useRouter();

  const completedMilestones = program.milestones.filter((m) => m.completed).length;
  const totalMilestones = program.milestones.length;
  const milestoneProgress = totalMilestones > 0
    ? Math.round((completedMilestones / totalMilestones) * 100)
    : 0;

  const totalEnrollmentTarget = program.studies.reduce(
    (sum, study) => sum + study.enrollmentTarget,
    0
  );
  const totalEnrollmentActual = program.studies.reduce(
    (sum, study) => sum + study.enrollmentActual,
    0
  );
  const enrollmentProgress = totalEnrollmentTarget > 0
    ? Math.round((totalEnrollmentActual / totalEnrollmentTarget) * 100)
    : 0;

  const handleViewDetails = () => {
    router.push(`/program/${program.id}`);
  };

  return (
    <div className="space-y-6">
      <section>
        <h3 className="mb-4 text-lg font-semibold text-gray-900">
          Program Summary
        </h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-600">
              Therapeutic Area
            </span>
            <span className="text-sm text-gray-900">
              {program.therapeuticArea}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-600">Phase</span>
            <PhaseCellRenderer value={program.phase} />
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-600">Status</span>
            <StatusCellRenderer value={program.status} />
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-600">Risk Level</span>
            <RiskLevelCellRenderer value={program.riskLevel} />
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-600">Start Date</span>
            <span className="text-sm text-gray-900">
              {new Date(program.startDate).toLocaleDateString()}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-600">End Date</span>
            <span className="text-sm text-gray-900">
              {new Date(program.endDate).toLocaleDateString()}
            </span>
          </div>
        </div>
      </section>

      <section>
        <h3 className="mb-4 text-lg font-semibold text-gray-900">
          Milestones Overview
        </h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">
              {completedMilestones} of {totalMilestones} completed
            </span>
            <span className="font-semibold text-gray-900">
              {milestoneProgress}%
            </span>
          </div>

          <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200">
            <div
              className="h-full bg-green-500 transition-all"
              style={{ width: `${milestoneProgress}%` }}
            />
          </div>

          <div className="mt-4 space-y-2">
            {program.milestones.slice(0, 3).map((milestone) => (
              <div
                key={milestone.id}
                className="flex items-start gap-2 rounded-lg bg-gray-50 p-3"
              >
                <div className="mt-0.5">
                  {milestone.completed ? (
                    <svg
                      className="h-5 w-5 text-green-500"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                  ) : (
                    <svg
                      className="h-5 w-5 text-gray-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm0-2a6 6 0 100-12 6 6 0 000 12z"
                        clipRule="evenodd"
                      />
                    </svg>
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">
                    {milestone.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <h3 className="mb-4 text-lg font-semibold text-gray-900">
          Studies Enrollment
        </h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">
              {totalEnrollmentActual} of {totalEnrollmentTarget} enrolled
            </span>
            <span className="font-semibold text-gray-900">
              {enrollmentProgress}%
            </span>
          </div>

          <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200">
            <div
              className={`h-full transition-all ${
                enrollmentProgress >= 100
                  ? "bg-green-500"
                  : enrollmentProgress >= 75
                    ? "bg-blue-500"
                    : enrollmentProgress >= 50
                      ? "bg-yellow-500"
                      : "bg-red-500"
              }`}
              style={{ width: `${Math.min(enrollmentProgress, 100)}%` }}
            />
          </div>

          <div className="mt-4 space-y-3">
            {program.studies.map((study) => {
              const studyProgress = study.enrollmentTarget > 0
                ? Math.round((study.enrollmentActual / study.enrollmentTarget) * 100)
                : 0;
              const isBehindTarget = study.enrollmentActual < study.enrollmentTarget;

              return (
                <div
                  key={study.id}
                  className="rounded-lg border border-gray-200 bg-white p-3"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-900">
                      {study.name}
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                        study.status === "Completed"
                          ? "bg-green-100 text-green-800"
                          : study.status === "Active" || study.status === "Enrolling"
                            ? "bg-blue-100 text-blue-800"
                            : study.status === "On Hold"
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {study.status}
                    </span>
                  </div>

                  <div className="mb-2 flex items-center justify-between text-xs text-gray-600">
                    <span>
                      {study.enrollmentActual} / {study.enrollmentTarget}
                    </span>
                    <span className="font-semibold">{studyProgress}%</span>
                  </div>

                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-gray-200">
                    <div
                      className={`h-full transition-all ${
                        studyProgress >= 100
                          ? "bg-green-500"
                          : isBehindTarget
                            ? "bg-red-500"
                            : "bg-blue-500"
                      }`}
                      style={{ width: `${Math.min(studyProgress, 100)}%` }}
                    />
                  </div>

                  {isBehindTarget && study.status !== "Completed" && (
                    <p className="mt-2 text-xs text-red-600">
                      ⚠️ Behind enrollment target
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <div className="sticky bottom-0 border-t border-gray-200 bg-white pt-4">
        <button
          onClick={handleViewDetails}
          className="w-full rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          View Full Details
        </button>
      </div>
    </div>
  );
};
