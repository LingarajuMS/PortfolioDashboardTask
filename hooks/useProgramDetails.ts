import useSWR from "swr";
import { getProgramWithDetails } from "@/services/api/mockApi";
import type { ProgramWithDetails } from "@/types";

export const useProgramDetails = (programId: string | null) => {
  const { data, error, isLoading, mutate } = useSWR<ProgramWithDetails | undefined>(
    programId ? `/api/programs/${programId}/details` : null,
    () => (programId ? getProgramWithDetails(programId) : undefined),
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: false,
    }
  );

  return {
    program: data,
    isLoading,
    isError: error,
    mutate,
  };
};

