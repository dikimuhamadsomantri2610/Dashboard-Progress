import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { ProgressRow, ContainerCounts } from "@/types/dashboard";

interface ProgressTableProps {
  rows: ProgressRow[];
  counts: ContainerCounts;
}

function fmt(n: number): string {
  return new Intl.NumberFormat("id-ID").format(Math.round(n));
}

function getPctStyle(pct: number): { bar: string; text: string } {
  if (pct >= 90) return { bar: "bg-green-500", text: "text-green-700" };
  if (pct >= 70) return { bar: "bg-amber-400", text: "text-amber-700" };
  if (pct >= 40) return { bar: "bg-orange-400", text: "text-orange-700" };
  return { bar: "bg-red-400", text: "text-red-600" };
}

function ActionButton({
  row,
  counts,
}: {
  row: ProgressRow;
  counts: ContainerCounts;
}) {
  const { description, status } = row;

  if (description === "Picking PDT")
    return (
      <a href="/err-lokpick">
        <button className="neo-btn neo-btn-cyan text-xs">
          <ExternalLink className="w-3 h-3" />
          {fmt(counts.errorLines)} Lines
        </button>
      </a>
    );
  if (description === "Container Id multi Jalur/Allocate")
    return (
      <a href="/err-multi">
        <button className="neo-btn neo-btn-red text-xs">
          <AlertTriangle className="w-3 h-3" />
          Detail
        </button>
      </a>
    );
  if (description === "PTL Putaway From EPS")
    return (
      <a href="/ptl-putaway">
        <button className="neo-btn neo-btn-amber text-xs">
          <ExternalLink className="w-3 h-3" />
          Detail
        </button>
      </a>
    );
  if (description === "Error Putaway Response From SCALE")
    return (
      <a href="/err-putaway">
        <button className="neo-btn neo-btn-red text-xs">
          <AlertTriangle className="w-3 h-3" />
          Detail
        </button>
      </a>
    );
  if (description === "CONFIRM QTY PICK = 0")
    return (
      <a href="/confirm-qty-nol">
        <button className="neo-btn neo-btn-green text-xs">
          <CheckCircle2 className="w-3 h-3" />
          Detail
        </button>
      </a>
    );
  if (status === "DOW")
    return (
      <a href="/odl-pending">
        <button className={`neo-btn text-xs ${counts.hasWarning ? "neo-btn-amber" : "neo-btn-cyan"}`}>
          <ExternalLink className="w-3 h-3" />
          {fmt(counts.pendingContainers)} Cont.
        </button>
      </a>
    );
  return <span className="text-muted-foreground text-xs">—</span>;
}

function getDisplayCount(row: ProgressRow, counts: ContainerCounts): number {
  return row.description === "Picking PDT" ? counts.errorContainers : row.rec;
}

export default function ProgressTable({ rows, counts }: ProgressTableProps) {
  return (
    <Card className="neo-card overflow-hidden">
      {/* Header */}
      <CardHeader className="neo-section-header rounded-t-lg -mx-[2px] -mt-[2px] mb-0">
        <div className="w-7 h-7 rounded-md bg-amber-400 border-2 border-white/30 flex items-center justify-center"
          style={{ boxShadow: "2px 2px 0 rgba(0,0,0,0.4)" }}>
          <Activity className="w-4 h-4 text-[#1C1917]" />
        </div>
        <CardTitle className="text-white text-sm font-black uppercase tracking-widest">
          Progress Table
        </CardTitle>
        <Badge variant="outline" className="ml-auto text-white border-white/30 text-xs">
          {rows.length} rows
        </Badge>
      </CardHeader>

      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-zinc-50 border-b-2 border-[#1C1917] hover:bg-zinc-50">
                <TableHead className="font-black uppercase text-xs tracking-widest text-[#1C1917] w-[260px] border-r border-zinc-200">
                  Description
                </TableHead>
                <TableHead className="font-black uppercase text-xs tracking-widest text-[#1C1917] border-r border-zinc-200">
                  Progress
                </TableHead>
                <TableHead className="font-black uppercase text-xs tracking-widest text-[#1C1917] text-right w-[110px] border-r border-zinc-200">
                  Total Cont.
                </TableHead>
                <TableHead className="font-black uppercase text-xs tracking-widest text-[#1C1917] text-center w-[120px]">
                  Action
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} className="text-center py-10 text-muted-foreground font-semibold">
                    Tidak ada data tersedia
                  </TableCell>
                </TableRow>
              ) : (
                rows.map((row, idx) => {
                  const style = getPctStyle(row.pct);
                  return (
                    <TableRow
                      key={idx}
                      className="border-b border-zinc-100 hover:bg-zinc-50 transition-colors"
                    >
                      {/* Description */}
                      <TableCell className="py-3 border-r border-zinc-100">
                        <span className="font-semibold text-sm text-[#1C1917]">
                          {row.description}
                        </span>
                      </TableCell>

                      {/* Progress Bar */}
                      <TableCell className="py-3 border-r border-zinc-100 min-w-[180px]">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-4 bg-zinc-100 border border-zinc-200 rounded-full overflow-hidden">
                            <div
                              className={`h-full ${style.bar} rounded-full transition-all duration-700 flex items-center justify-end pr-1.5`}
                              style={{ width: `${Math.min(row.pct, 100)}%` }}
                            >
                              {row.pct > 18 && (
                                <span className="text-[9px] font-black text-white">
                                  {row.pct.toFixed(1)}%
                                </span>
                              )}
                            </div>
                          </div>
                          {row.pct <= 18 && (
                            <span className={`text-xs font-bold w-10 tabular-nums ${style.text}`}>
                              {row.pct.toFixed(1)}%
                            </span>
                          )}
                        </div>
                      </TableCell>

                      {/* Count */}
                      <TableCell className="py-3 text-right border-r border-zinc-100">
                        <span className="font-black text-base tabular-nums text-[#1C1917]">
                          {fmt(getDisplayCount(row, counts))}
                        </span>
                      </TableCell>

                      {/* Action */}
                      <TableCell className="py-3 text-center">
                        <ActionButton row={row} counts={counts} />
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
