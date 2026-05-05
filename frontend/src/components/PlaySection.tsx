import { Play, Pause, LayoutGrid } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { PlayData } from "@/types/dashboard";

interface PlaySectionProps {
  plays: PlayData[];
  holdCount: number;
}

function fmt(n: number): string {
  return new Intl.NumberFormat("id-ID").format(Math.round(n));
}

export default function PlaySection({ plays, holdCount }: PlaySectionProps) {
  const totalOdl  = plays.reduce((s, p) => s + p.odl,  0);
  const totalToko = plays.reduce((s, p) => s + p.toko, 0);
  const activeCount = plays.filter((p) => p.play === "Y").length;

  return (
    <Card className="neo-card overflow-hidden">
      {/* Header */}
      <CardHeader className="neo-section-header bg-amber-400 rounded-t-lg mx-[2px] mt-[2px] mb-0">
        <div className="w-7 h-7 rounded-md bg-white/30 border-2 border-white/30 flex items-center justify-center">
          <LayoutGrid className="w-4 h-4 text-white" />
        </div>
        <CardTitle className="text-white text-sm font-black uppercase tracking-widest">
          Gelombang Picking (CEKPLAY)
        </CardTitle>
        <div className="ml-auto flex items-center gap-2">
          <Badge variant="outline" className="border-[#1C1917]/40 text-[#1C1917] text-xs">
            Aktif: {activeCount}/{plays.length}
          </Badge>
          <Badge
            variant="outline"
            className="border-[#1C1917]/40 text-[#1C1917] text-xs"
          >
            On Hold: {fmt(holdCount)}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="p-4">
        {plays.length === 0 ? (
          <p className="text-center py-6 text-muted-foreground font-semibold">
            — Tidak ada data gelombang hari ini —
          </p>
        ) : (
          <>
            {/* Play cards grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 mb-4">
              {plays.map((p) => {
                const isActive = p.play === "Y";
                return (
                  <div
                    key={p.seq}
                    className={`border-2 border-[#1C1917] rounded-xl p-3 flex flex-col items-center transition-all ${
                      isActive
                        ? "bg-amber-50 shadow-[3px_3px_0_#1C1917]"
                        : "bg-zinc-50 shadow-[2px_2px_0_#D4D4D4]"
                    }`}
                  >
                    <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-2">
                      PLAY {p.seq}
                    </span>
                    <div className={`w-9 h-9 rounded-full border-2 flex items-center justify-center mb-2 ${
                      isActive
                        ? "bg-amber-400 border-[#1C1917]"
                        : "bg-zinc-200 border-zinc-300"
                    }`}>
                      {isActive ? (
                        <Play className="w-4 h-4 text-[#1C1917] fill-[#1C1917]" />
                      ) : (
                        <Pause className="w-4 h-4 text-zinc-400" />
                      )}
                    </div>
                    <div className="w-full text-center border-t border-zinc-200 pt-2 space-y-0.5">
                      <p className="text-[10px] text-muted-foreground">
                        ODL: <span className="font-black text-[#1C1917]">{fmt(p.odl)}</span>
                      </p>
                      <p className="text-[10px] text-muted-foreground">
                        Toko: <span className="font-black text-[#1C1917]">{fmt(p.toko)}</span>
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Summary row */}
            <div className="flex flex-wrap gap-6 px-2 pt-2 border-t border-zinc-100 text-sm">
              {[
                { label: "Total ODL",   val: fmt(totalOdl),  color: "text-blue-600" },
                { label: "Total Toko",  val: fmt(totalToko), color: "text-amber-600" },
                { label: "Play Aktif",  val: `${activeCount}/${plays.length}`, color: "text-green-700" },
                { label: "On Hold",     val: fmt(holdCount), color: "text-red-600" },
              ].map(({ label, val, color }) => (
                <div key={label} className="flex items-center gap-1.5">
                  <span className="text-muted-foreground text-xs">{label}:</span>
                  <span className={`font-black tabular-nums ${color}`}>{val}</span>
                </div>
              ))}
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
