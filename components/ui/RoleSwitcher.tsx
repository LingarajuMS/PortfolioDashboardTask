"use client";

import React from "react";
import { useAuth } from "@/lib/auth/AuthContext";

export const RoleSwitcher: React.FC = () => {
  const { user, switchRole, isEditor } = useAuth();

  if (!user) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 rounded-lg border border-gray-300 bg-white p-4 shadow-lg">
      <div className="mb-2 text-sm font-semibold text-gray-700">
        Dev Mode: Role Switcher
      </div>
      <div className="mb-2 text-xs text-gray-600">
        Current: <span className="font-medium">{user.name}</span> (
        {user.role})
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => switchRole("viewer")}
          disabled={!isEditor}
          className={`rounded px-3 py-1 text-sm font-medium transition-colors ${
            !isEditor
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          }`}
        >
          Viewer
        </button>
        <button
          onClick={() => switchRole("editor")}
          disabled={isEditor}
          className={`rounded px-3 py-1 text-sm font-medium transition-colors ${
            isEditor
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          }`}
        >
          Editor
        </button>
      </div>
    </div>
  );
};

