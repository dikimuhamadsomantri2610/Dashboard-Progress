"use client";

import { useState, useEffect, useCallback } from "react";
import Navbar from "@/components/Navbar";
import SummaryBar from "@/components/SummaryBar";
import MetricCard from "@/components/MetricCard";
import ProgressTable from "@/components/ProgressTable";
import PlaySection from "@/components/PlaySection";
import AisleTable from "@/components/AisleTable";
import StoreTable from "@/components/StoreTable";
import { AlertCircle } from "lucide-react";
import type {
  SummaryData,
  ProgressRow,
  PlayData,
  ContainerCounts,
  AisleRow,
  StoreRow,
} from "@/types/dashboard";
import { api } from "@/lib/api";
import mockData from "@/data/mock.json";

const AUTO_REFRESH_SECONDS = 100;

const INITIAL_SUMMARY: SummaryData = {
  tpocar: 0, tpicking: 0, pct: 0, totPocar: 0, totalQtyPocar: 0,
  qtyPicking: 0, cPocar: 0, cPicking: 0, tpocar1: 0, tpicking1: 0,
  pct1: 0, qtyPocar1: 0, qtyPicking1: 0, cPocar1: 0, cPicking1: 0,
  pickStart: "-", pickEnd: "-", totalPo: 0, totalPick: 0,
  totalQtyPick: 0, qtyTotalOrder: 0, totalItemOrder: 0, totalItemPick: 0,
  pctTotalV: 0, pctTotalQ: 0, pctTotalW: 0, pctItem: 0,
};

const INITIAL_CONTAINERS: ContainerCounts = {
  pendingContainers: 0, errorContainers: 0, errorLines: 0, hasWarning: false, holdCount: 0,
};

// ─── Loading Skeleton ──────────────────────────────────────────────────────
function LoadingSkeleton() {
  return (
    <div className="space-y-4 neo-loading">
      <div className="h-32 bg-white border-2 border-zinc-200 rounded-lg" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="h-56 bg-white border-2 border-zinc-200 rounded-lg" />
        <div className="h-56 bg-white border-2 border-zinc-200 rounded-lg" />
      </div>
      <div className="h-80 bg-white border-2 border-zinc-200 rounded-lg" />
    </div>
  );
}

// ─── Error Banner ──────────────────────────────────────────────────────────
function ErrorBanner({ message }: { message: string }) {
  return (
    <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg mb-6 flex items-start gap-3">
      <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
      <div>
        <p className="text-red-800 font-bold text-sm">Offline Mode (Menampilkan Data Mock)</p>
        <p className="text-red-600 text-xs mt-1">{message}</p>
      </div>
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────
export default function HomePage() {
  const [summary, setSummary] = useState<SummaryData>(INITIAL_SUMMARY);
  const [progressRows, setProgressRows] = useState<ProgressRow[]>([]);
  const [plays, setPlays] = useState<PlayData[]>([]);
  const [containers, setContainers] = useState<ContainerCounts>(INITIAL_CONTAINERS);
  const [aisles, setAisles] = useState<AisleRow[]>([]);
  const [stores, setStores] = useState<StoreRow[]>([]);
  
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState("");
  const [countdown, setCountdown] = useState(AUTO_REFRESH_SECONDS);

  const fetchAll = useCallback(async (isManual = false) => {
    if (isManual) setIsRefreshing(true);
    setError(null);

    try {
      const [sum, prog, play, cont, aisle, store] = await Promise.all([
        api.getDashboardSummary(),
        api.getProgressData(),
        api.getPlayData(),
        api.getContainerCounts(),
        api.getAisleProgress().catch(() => []), // Fallback if endpoint not ready
        api.getStoreProgress().catch(() => []), // Fallback if endpoint not ready
      ]);
      setSummary(sum);
      setProgressRows(prog);
      setPlays(play);
      setContainers(cont);
      setAisles(aisle);
      setStores(store);
      setLastUpdated(new Date().toLocaleTimeString("id-ID"));
      setCountdown(AUTO_REFRESH_SECONDS);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Unknown error";
      setError(msg);
      
      // Fallback ke data mock
      setSummary(mockData.summary);
      setProgressRows(mockData.progress);
      setPlays(mockData.play);
      setContainers(mockData.containers);
      setAisles(mockData.aisle);
      setStores(mockData.store);
      
      setLastUpdated(new Date().toLocaleTimeString("id-ID") + " (Offline Mode)");
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    const init = async () => {
      await fetchAll();
    };
    init();
  }, [fetchAll]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          fetchAll();
          return AUTO_REFRESH_SECONDS;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [fetchAll]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar
        lastUpdated={lastUpdated}
        onRefresh={() => fetchAll(true)}
        isRefreshing={isRefreshing}
        countdown={countdown}
        isOnline={!error}
      />

      <main className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Page Title */}
        <div className="flex items-center gap-4">
          <div className="w-2 h-10 bg-blue-600 rounded-full" />
          <div>
            <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#1C1917]">
              Dashboard Progress
            </h1>
            <p className="text-muted-foreground text-sm font-medium">
              Real-time Warehouse Monitoring
            </p>
          </div>
        </div>

        {error && <ErrorBanner message={error} />}

        {isLoading ? (
          <LoadingSkeleton />
        ) : (
          <div className="space-y-6">
            {/* Top row: Summary */}
            <SummaryBar data={summary} />

            {/* Metrics */}
            <MetricCard summary={summary} />

            {/* Main Progress */}
            <ProgressTable rows={progressRows} counts={containers} />

            {/* Play Section */}
            <PlaySection plays={plays} holdCount={containers.holdCount} />

            {/* Aisle & Store split view */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <AisleTable rows={aisles} />
              <StoreTable rows={stores} />
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t-2 border-border mt-12 py-6 bg-white">
        <div className="max-w-screen-2xl mx-auto px-4 text-center">
          <p className="text-muted-foreground text-xs font-medium">
            YOGYA DCG · EPS GBG Dashboard · Auto-refresh {AUTO_REFRESH_SECONDS}s
          </p>
        </div>
      </footer>
    </div>
  );
}
