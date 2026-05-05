"use client";

import { RefreshCw, Clock, Wifi, WifiOff } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Separator } from "@/components/ui/separator";

interface NavbarProps {
  lastUpdated: string;
  onRefresh: () => void;
  isRefreshing: boolean;
  countdown: number;
  isOnline: boolean;
}

export default function Navbar({
  lastUpdated,
  onRefresh,
  isRefreshing,
  countdown,
  isOnline,
}: NavbarProps) {
  return (
    <header className="bg-white border-b-2 border-[#1C1917] sticky top-0 z-50">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-3 shrink-0">
          <div
            className="w-8 h-8 rounded-lg bg-amber-400 border-2 border-[#1C1917] flex items-center justify-center font-black text-[#1C1917] text-base"
            style={{ boxShadow: "2px 2px 0 #1C1917" }}
          >
            Y
          </div>
          <div>
            <p className="font-black text-[#1C1917] text-sm leading-none">
              YOGYA DCG
            </p>
            <p className="text-muted-foreground text-xs">
              EPS GBG · Progress Picking
            </p>
          </div>
        </div>

        <Separator orientation="vertical" className="h-8 hidden sm:block" />

        {/* Center: status */}
        <div className="hidden md:flex items-center gap-2 flex-1 min-w-0">
          {isOnline ? (
            <Wifi className="w-3.5 h-3.5 text-green-600 shrink-0" />
          ) : (
            <WifiOff className="w-3.5 h-3.5 text-red-500 shrink-0" />
          )}
          <span className="text-muted-foreground text-xs truncate">
            Terakhir update:&nbsp;
            <span className="text-foreground font-semibold">{lastUpdated || "—"}</span>
          </span>
        </div>

        {/* Right: controls */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Countdown */}
          <Tooltip>
            <TooltipTrigger>
              <Badge
                variant="outline"
                className={`hidden sm:flex items-center gap-1 font-mono text-xs border-2 rounded-lg px-2 py-1 ${
                  countdown <= 15
                    ? "border-red-400 text-red-600 bg-red-50"
                    : "border-[#1C1917] text-[#1C1917] bg-amber-50"
                }`}
              >
                <Clock className="w-3 h-3" />
                {countdown}s
              </Badge>
            </TooltipTrigger>
            <TooltipContent>Auto-refresh dalam {countdown} detik</TooltipContent>
          </Tooltip>

          {/* Refresh button */}
          <button
            onClick={onRefresh}
            disabled={isRefreshing}
            className="neo-btn neo-btn-blue disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 ${isRefreshing ? "animate-spin" : ""}`}
            />
            <span className="hidden sm:inline">
              {isRefreshing ? "Loading..." : "Refresh"}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
