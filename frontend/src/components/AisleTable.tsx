import { MapPin, Box } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export interface AisleRow {
  aisle: string;
  qtyOrder: number;
  qtyPick: number;
  pct: number;
}

interface AisleTableProps {
  rows: AisleRow[];
}

function fmt(n: number): string {
  return new Intl.NumberFormat("id-ID").format(Math.round(n));
}

function getCardStyle(pct: number) {
  if (pct >= 90) return "bg-emerald-50 border-[#1C1917] shadow-[3px_3px_0_#10B981]";
  if (pct >= 70) return "bg-amber-50 border-[#1C1917] shadow-[3px_3px_0_#F59E0B]";
  if (pct >= 40) return "bg-orange-50 border-[#1C1917] shadow-[3px_3px_0_#F97316]";
  return "bg-rose-50 border-[#1C1917] shadow-[3px_3px_0_#F43F5E]";
}

function getProgressColor(pct: number) {
  if (pct >= 90) return "bg-emerald-500";
  if (pct >= 70) return "bg-amber-400";
  if (pct >= 40) return "bg-orange-400";
  return "bg-rose-500";
}

export default function AisleTable({ rows }: AisleTableProps) {
  const totalOrder = rows.reduce((acc, row) => acc + row.qtyOrder, 0);
  const totalPick = rows.reduce((acc, row) => acc + row.qtyPick, 0);
  const overallPct = totalOrder > 0 ? (totalPick / totalOrder) * 100 : 0;

  return (
    <Card className="neo-card overflow-hidden">
      {/* Header */}
      <CardHeader className="neo-section-header bg-teal-500 rounded-t-lg -mx-[2px] -mt-[2px] mb-0">
        <div className="w-7 h-7 rounded-md bg-white/20 border-2 border-white/30 flex items-center justify-center">
          <MapPin className="w-4 h-4 text-white" />
        </div>
        <CardTitle className="text-white text-sm font-black uppercase tracking-widest">
          List Progress ALL AISLE
        </CardTitle>
        <div className="ml-auto flex items-center gap-2">
          <Badge variant="outline" className="text-white border-white/30 text-xs">
            {rows.length} Koridor
          </Badge>
          <Badge variant="outline" className="text-white border-white/30 text-xs font-bold">
            Total: {overallPct.toFixed(1)}%
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="p-4">
        {rows.length === 0 ? (
          <p className="text-center py-10 text-muted-foreground font-semibold">
            — Tidak ada data koridor —
          </p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-h-[420px] overflow-y-auto p-1">
            {rows.map((row, idx) => {
              const cardClass = getCardStyle(row.pct);
              const barClass = getProgressColor(row.pct);
              return (
                <div
                  key={idx}
                  className={`border-2 rounded-xl p-3 flex flex-col transition-all hover:-translate-y-1 ${cardClass}`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-1.5">
                      <Box className="w-4 h-4 text-[#1C1917]" />
                      <span className="font-black text-sm text-[#1C1917] font-mono tracking-wider">
                        {row.aisle || "—"}
                      </span>
                    </div>
                    <span className="text-xs font-black tabular-nums text-[#1C1917]">
                      {row.pct.toFixed(1)}%
                    </span>
                  </div>

                  <div className="w-full h-2 bg-white/60 border border-[#1C1917]/20 rounded-full overflow-hidden mb-3">
                    <div
                      className={`h-full ${barClass} transition-all duration-700`}
                      style={{ width: `${Math.min(row.pct, 100)}%` }}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2 mt-auto border-t border-[#1C1917]/10 pt-2">
                    <div>
                      <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider mb-0.5">Order</p>
                      <p className="text-xs font-black text-[#1C1917] tabular-nums">{fmt(row.qtyOrder)}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider mb-0.5">Pick</p>
                      <p className="text-xs font-black text-[#1C1917] tabular-nums">{fmt(row.qtyPick)}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
