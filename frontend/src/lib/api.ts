import type {
  SummaryData,
  ProgressRow,
  PlayData,
  ContainerCounts,
  AisleRow,
  StoreRow,
  ApiResponse,
} from "@/types/dashboard";

const BACKEND_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL ?? "http://localhost:5000";

async function fetchApi<T>(endpoint: string): Promise<T> {
  const res = await fetch(`${BACKEND_URL}${endpoint}`, {
    next: { revalidate: 0 }, // selalu fresh, no cache
  });

  if (!res.ok) {
    throw new Error(`HTTP ${res.status}: ${res.statusText}`);
  }

  const json: ApiResponse<T> = await res.json();

  if (!json.success || !json.data) {
    throw new Error(json.message ?? "API error");
  }

  return json.data;
}

export const api = {
  getDashboardSummary: () =>
    fetchApi<SummaryData>("/api/dashboard/summary"),

  getProgressData: () =>
    fetchApi<ProgressRow[]>("/api/dashboard/progress"),

  getPlayData: () =>
    fetchApi<PlayData[]>("/api/dashboard/play"),

  getContainerCounts: () =>
    fetchApi<ContainerCounts>("/api/dashboard/containers"),

  getAisleProgress: () =>
    fetchApi<AisleRow[]>("/api/dashboard/aisle"),

  getStoreProgress: () =>
    fetchApi<StoreRow[]>("/api/dashboard/store"),

  healthCheck: () =>
    fetchApi<{ message: string; timestamp: string }>("/api/health"),
};

