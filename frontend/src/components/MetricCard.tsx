import { Clock, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import type { SummaryData } from "@/types/dashboard";

interface MetricCardProps {
  summary: SummaryData;
}

function fmtPct(n: number): string {
  return n.toFixed(2).replace(".", ",");
}

function getPctColor(pct: number) {
  if (pct >= 90) return { text: "text-green-700", indicator: "bg-green-600", badge: "text-green-700 border-green-300 bg-green-50" };
  if (pct >= 70) return { text: "text-amber-700", indicator: "bg-amber-500", badge: "text-amber-700 border-amber-300 bg-amber-50" };
  if (pct >= 50) return { text: "text-orange-700", indicator: "bg-orange-500", badge: "text-orange-700 border-orange-300 bg-orange-50" };
  return { text: "text-red-600", indicator: "bg-red-500", badge: "text-red-600 border-red-300 bg-red-50" };
}

const serviceLevels = [
  { label: "Quantity (70%)",      key: "pctTotalQ" as const },
  { label: "Value (30%)",         key: "pctTotalV" as const },
  { label: "Bobot (0.7Q+0.3V)",  key: "pctTotalW" as const },
  { label: "Item",                key: "pctItem"   as const },
];

export default function MetricCard({ summary }: MetricCardProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {/* Waktu Picking */}
      <Card className="neo-card">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-sm font-black uppercase tracking-widest text-muted-foreground">
            <div className="w-7 h-7 rounded-lg bg-cyan-100 border-2 border-[#1C1917] flex items-center justify-center"
              style={{ boxShadow: "2px 2px 0 #1C1917" }}>
              <Clock className="w-4 h-4 text-cyan-700" />
            </div>
            Waktu Picking
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-around bg-zinc-50 border-2 border-[#1C1917] rounded-xl p-5"
            style={{ boxShadow: "2px 2px 0 #1C1917" }}>
            <div className="text-center">
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1">
                Start
              </p>
              <p className="text-4xl font-black text-[#1C1917] tabular-nums tracking-tight">
                {summary.pickStart || "—:—"}
              </p>
            </div>
            <div className="flex flex-col items-center gap-1">
              <div className="w-px h-6 bg-border" />
              <span className="text-xs font-bold text-muted-foreground">→</span>
              <div className="w-px h-6 bg-border" />
            </div>
            <div className="text-center">
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1">
                Finish
              </p>
              <p className="text-4xl font-black text-[#1C1917] tabular-nums tracking-tight">
                {summary.pickEnd || "—:—"}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Service Level */}
      <Card className="neo-card">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-sm font-black uppercase tracking-widest text-muted-foreground">
            <div className="w-7 h-7 rounded-lg bg-green-100 border-2 border-[#1C1917] flex items-center justify-center"
              style={{ boxShadow: "2px 2px 0 #1C1917" }}>
              <TrendingUp className="w-4 h-4 text-green-700" />
            </div>
            Service Level
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {serviceLevels.map(({ label, key }) => {
            const pct = summary[key];
            const colors = getPctColor(pct);
            return (
              <div key={key}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-semibold text-muted-foreground">{label}</span>
                  <Badge
                    variant="outline"
                    className={`font-black text-sm border-2 tabular-nums px-2 py-0.5 ${colors.badge}`}
                  >
                    {fmtPct(pct)}%
                  </Badge>
                </div>
                <div className="h-3 bg-zinc-100 border border-zinc-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${colors.indicator} rounded-full transition-all duration-700`}
                    style={{ width: `${Math.min(pct, 100)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
