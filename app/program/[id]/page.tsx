"use client";

import React from "react";
import Link from "next/link";
import { useProgramDetails } from "@/hooks/useProgramDetails";
import { useAuth } from "@/lib/auth/AuthContext";
import { updateProgram } from "@/services/api/mockApi";
import type { Program } from "@/types";
import {
  PhaseCellRenderer,
  StatusCellRenderer,
  RiskLevelCellRenderer,
} from "@/features/programs/components/ProgramCellRenderers";

interface ProgramDetailsPageProps {
  params: Promise<{ id: string }>;
}

export default function ProgramDetailsPage({ params }: ProgramDetailsPageProps) {
  const [programId, setProgramId] = React.useState<string | null>(null);
  const [isEditMode, setIsEditMode] = React.useState(false);
  const [isSaving, setIsSaving] = React.useState(false);
  const [editedData, setEditedData] = React.useState<Partial<Program>>({});
  const [saveMessage, setSaveMessage] = React.useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const { isEditor } = useAuth();

  React.useEffect(() => {
    params.then((p) => setProgramId(p.id));
  }, [params]);

  const { program, isLoading, isError, mutate } = useProgramDetails(programId);

  const handleEditClick = () => {
    if (program) {
      setEditedData({
        phase: program.phase,
        status: program.status,
        riskLevel: program.riskLevel,
        startDate: program.startDate,
        endDate: program.endDate,
        description: program.description,
      });
      setIsEditMode(true);
      setSaveMessage(null);
    }
  };

  const handleCancelEdit = () => {
    setIsEditMode(false);
    setEditedData({});
    setSaveMessage(null);
  };

  const handleSaveChanges = async () => {
    if (!programId || !program) return;

    setIsSaving(true);
    setSaveMessage(null);

    const optimisticData = {
      ...program,
      ...editedData,
      lastUpdated: new Date().toISOString().split("T")[0],
    };

    try {
      await mutate(optimisticData, false);
      await updateProgram(programId, editedData);
      await mutate();

      setIsEditMode(false);
      setEditedData({});
      setSaveMessage({
        type: "success",
        text: "Changes saved successfully!",
      });
      setTimeout(() => setSaveMessage(null), 3000);
    } catch (error) {
      await mutate();
      setSaveMessage({
        type: "error",
        text: "Failed to save changes. Please try again.",
      });
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-gray-200 border-t-blue-600"></div>
          <p className="mt-4 text-gray-600">Loading program details...</p>
        </div>
      </div>
    );
  }

  if (isError || !program) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Program Not Found</h1>
          <p className="mt-2 text-gray-600">
            The program you're looking for doesn't exist.
          </p>
          <Link
            href="/programs"
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            ← Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const completedMilestones = program.milestones.filter((m) => m.completed).length;
  const totalMilestones = program.milestones.length;
  const milestoneProgress =
    totalMilestones > 0 ? Math.round((completedMilestones / totalMilestones) * 100) : 0;

  const totalEnrollmentTarget = program.studies.reduce(
    (sum, study) => sum + study.enrollmentTarget,
    0
  );
  const totalEnrollmentActual = program.studies.reduce(
    (sum, study) => sum + study.enrollmentActual,
    0
  );
  const enrollmentProgress =
    totalEnrollmentTarget > 0
      ? Math.round((totalEnrollmentActual / totalEnrollmentTarget) * 100)
      : 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-white focus:shadow-lg"
      >
        Skip to main content
      </a>

      <header className="border-b border-gray-200 bg-white" role="banner">
        <div className="mx-auto max-w-7xl px-8 py-6">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <Link
                href="/programs"
                className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-blue-600 transition-colors hover:text-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded"
                aria-label="Back to programs dashboard"
              >
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
                Back to Dashboard
              </Link>

              <h1 className="text-3xl font-bold text-gray-900">{program.name}</h1>
              <p className="mt-2 text-sm text-gray-600">{program.therapeuticArea}</p>
            </div>

            {isEditor && (
              <div className="flex items-center gap-3">
                {!isEditMode ? (
                  <button
                    onClick={handleEditClick}
                    className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                  >
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                      />
                    </svg>
                    Edit Program
                  </button>
                ) : (
                  <>
                    <button
                      onClick={handleCancelEdit}
                      disabled={isSaving}
                      className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleSaveChanges}
                      disabled={isSaving}
                      className="inline-flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {isSaving ? (
                        <>
                          <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                          Saving...
                        </>
                      ) : (
                        <>
                          <svg
                            className="h-4 w-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                          Save Changes
                        </>
                      )}
                    </button>
                  </>
                )}
              </div>
            )}
          </div>

          {saveMessage && (
            <div
              className={`mt-4 rounded-lg p-4 ${
                saveMessage.type === "success"
                  ? "bg-green-50 text-green-800"
                  : "bg-red-50 text-red-800"
              }`}
              role="alert"
              aria-live="polite"
            >
              <div className="flex items-center gap-2">
                {saveMessage.type === "success" ? (
                  <svg
                    className="h-5 w-5 text-green-600"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                ) : (
                  <svg
                    className="h-5 w-5 text-red-600"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                      clipRule="evenodd"
                    />
                  </svg>
                )}
                <p className="text-sm font-medium">{saveMessage.text}</p>
              </div>
            </div>
          )}
        </div>
      </header>

      <main
        id="main-content"
        className="mx-auto max-w-7xl px-8 py-8"
        role="main"
        aria-label="Program details"
      >
        <div className="space-y-8">
          <section>
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">
              Program Summary
            </h2>
            <div className="rounded-lg bg-white p-6 shadow-sm">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                <div>
                  <h3 className="text-sm font-medium text-gray-600">Phase</h3>
                  {isEditMode ? (
                    <select
                      value={editedData.phase || program.phase}
                      onChange={(e) =>
                        setEditedData({ ...editedData, phase: e.target.value as Program["phase"] })
                      }
                      className="mt-2 w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    >
                      <option value="Discovery">Discovery</option>
                      <option value="Preclinical">Preclinical</option>
                      <option value="Phase I">Phase I</option>
                      <option value="Phase II">Phase II</option>
                      <option value="Phase III">Phase III</option>
                      <option value="Phase IV">Phase IV</option>
                    </select>
                  ) : (
                    <div className="mt-2">
                      <PhaseCellRenderer value={program.phase} />
                    </div>
                  )}
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-600">Status</h3>
                  {isEditMode ? (
                    <select
                      value={editedData.status || program.status}
                      onChange={(e) =>
                        setEditedData({ ...editedData, status: e.target.value as Program["status"] })
                      }
                      className="mt-2 w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    >
                      <option value="Planning">Planning</option>
                      <option value="Active">Active</option>
                      <option value="On Hold">On Hold</option>
                      <option value="Completed">Completed</option>
                      <option value="Terminated">Terminated</option>
                    </select>
                  ) : (
                    <div className="mt-2">
                      <StatusCellRenderer value={program.status} />
                    </div>
                  )}
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-600">Risk Level</h3>
                  {isEditMode ? (
                    <select
                      value={editedData.riskLevel || program.riskLevel}
                      onChange={(e) =>
                        setEditedData({ ...editedData, riskLevel: e.target.value as Program["riskLevel"] })
                      }
                      className="mt-2 w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    >
                      <option value="Low">Low</option>
                      <option value="Medium">Medium</option>
                      <option value="High">High</option>
                      <option value="Critical">Critical</option>
                    </select>
                  ) : (
                    <div className="mt-2">
                      <RiskLevelCellRenderer value={program.riskLevel} />
                    </div>
                  )}
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-600">Start Date</h3>
                  {isEditMode ? (
                    <input
                      type="date"
                      value={editedData.startDate || program.startDate}
                      onChange={(e) =>
                        setEditedData({ ...editedData, startDate: e.target.value })
                      }
                      className="mt-2 w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  ) : (
                    <p className="mt-2 text-sm text-gray-900">
                      {new Date(program.startDate).toLocaleDateString()}
                    </p>
                  )}
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-600">End Date</h3>
                  {isEditMode ? (
                    <input
                      type="date"
                      value={editedData.endDate || program.endDate}
                      onChange={(e) =>
                        setEditedData({ ...editedData, endDate: e.target.value })
                      }
                      className="mt-2 w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  ) : (
                    <p className="mt-2 text-sm text-gray-900">
                      {new Date(program.endDate).toLocaleDateString()}
                    </p>
                  )}
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-600">Last Updated</h3>
                  <p className="mt-2 text-sm text-gray-900">
                    {new Date(program.lastUpdated).toLocaleDateString()}
                  </p>
                </div>
              </div>

              <div className="mt-6 border-t border-gray-200 pt-6">
                <h3 className="text-sm font-medium text-gray-600">Description</h3>
                {isEditMode ? (
                  <textarea
                    value={editedData.description || program.description || ""}
                    onChange={(e) =>
                      setEditedData({ ...editedData, description: e.target.value })
                    }
                    rows={4}
                    className="mt-2 w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    placeholder="Enter program description..."
                  />
                ) : (
                  <p className="mt-2 text-sm text-gray-900">
                    {program.description || "No description available"}
                  </p>
                )}
              </div>
            </div>
          </section>

          <section>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-2xl font-semibold text-gray-900">Milestones</h2>
              <div className="text-sm text-gray-600">
                <span className="font-semibold text-gray-900">
                  {completedMilestones}
                </span>{" "}
                of {totalMilestones} completed ({milestoneProgress}%)
              </div>
            </div>

            <div className="mb-6 h-3 w-full overflow-hidden rounded-full bg-gray-200">
              <div
                className="h-full bg-green-500 transition-all"
                style={{ width: `${milestoneProgress}%` }}
              />
            </div>

            <div className="space-y-4">
              {program.milestones.length === 0 ? (
                <div className="rounded-lg bg-white p-8 text-center shadow-sm">
                  <p className="text-gray-500">No milestones found</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {program.milestones.map((milestone) => (
                    <div
                      key={milestone.id}
                      className={`rounded-lg border-2 bg-white p-4 shadow-sm transition-all ${
                        milestone.completed
                          ? "border-green-200 bg-green-50"
                          : "border-gray-200"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="mt-1">
                          {milestone.completed ? (
                            <svg
                              className="h-6 w-6 text-green-600"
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
                              className="h-6 w-6 text-gray-400"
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
                          <h3 className="font-semibold text-gray-900">
                            {milestone.title}
                          </h3>
                          {milestone.description && (
                            <p className="mt-1 text-sm text-gray-600">
                              {milestone.description}
                            </p>
                          )}

                          <div className="mt-3 flex items-center gap-4 text-xs text-gray-600">
                            <div>
                              <span className="font-medium">Due:</span>{" "}
                              {new Date(milestone.dueDate).toLocaleDateString()}
                            </div>
                            {milestone.completed && milestone.completedDate && (
                              <div>
                                <span className="font-medium">Completed:</span>{" "}
                                {new Date(milestone.completedDate).toLocaleDateString()}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>

          <section>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-2xl font-semibold text-gray-900">
                Clinical Studies
              </h2>
              <div className="text-sm text-gray-600">
                <span className="font-semibold text-gray-900">
                  {totalEnrollmentActual}
                </span>{" "}
                of {totalEnrollmentTarget} enrolled ({enrollmentProgress}%)
              </div>
            </div>

            <div className="mb-6 h-3 w-full overflow-hidden rounded-full bg-gray-200">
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

            <div className="space-y-4">
              {program.studies.length === 0 ? (
                <div className="rounded-lg bg-white p-8 text-center shadow-sm">
                  <p className="text-gray-500">No studies found</p>
                </div>
              ) : (
                program.studies.map((study) => {
                  const studyProgress =
                    study.enrollmentTarget > 0
                      ? Math.round(
                          (study.enrollmentActual / study.enrollmentTarget) * 100
                        )
                      : 0;
                  const isBehindTarget =
                    study.enrollmentActual < study.enrollmentTarget;

                  return (
                    <div
                      key={study.id}
                      className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
                    >
                      <div className="mb-4 flex items-start justify-between">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">
                            {study.name}
                          </h3>
                          <p className="mt-1 text-sm text-gray-600">
                            Study ID: {study.id}
                          </p>
                        </div>
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-medium ${
                            study.status === "Completed"
                              ? "bg-green-100 text-green-800"
                              : study.status === "Active" ||
                                  study.status === "Enrolling"
                                ? "bg-blue-100 text-blue-800"
                                : study.status === "On Hold"
                                  ? "bg-yellow-100 text-yellow-800"
                                  : "bg-gray-100 text-gray-800"
                          }`}
                        >
                          {study.status}
                        </span>
                      </div>

                      <div className="mb-4">
                        <div className="mb-2 flex items-center justify-between text-sm">
                          <span className="font-medium text-gray-700">
                            Enrollment Progress
                          </span>
                          <span className="text-gray-600">
                            {study.enrollmentActual} / {study.enrollmentTarget} (
                            {studyProgress}%)
                          </span>
                        </div>
                        <div className="h-2.5 w-full overflow-hidden rounded-full bg-gray-200">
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
                          <p className="mt-2 flex items-center gap-1 text-xs text-red-600">
                            <svg
                              className="h-4 w-4"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path
                                fillRule="evenodd"
                                d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                                clipRule="evenodd"
                              />
                            </svg>
                            Behind enrollment target
                          </p>
                        )}
                      </div>

                      <div className="grid grid-cols-2 gap-4 border-t border-gray-200 pt-4">
                        <div>
                          <h4 className="text-xs font-medium text-gray-600">
                            Start Date
                          </h4>
                          <p className="mt-1 text-sm text-gray-900">
                            {new Date(study.startDate).toLocaleDateString()}
                          </p>
                        </div>
                        <div>
                          <h4 className="text-xs font-medium text-gray-600">
                            Estimated Completion
                          </h4>
                          <p className="mt-1 text-sm text-gray-900">
                            {new Date(
                              study.estimatedCompletionDate
                            ).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}


