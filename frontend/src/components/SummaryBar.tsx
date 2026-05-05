import {
  ShoppingCart,
  PackageCheck,
  Layers,
  BarChart3,
  FileText,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import type { SummaryData } from "@/types/dashboard";

interface SummaryBarProps {
  data: SummaryData;
}

function fmt(n: number): string {
  return new Intl.NumberFormat("id-ID").format(Math.round(n));
}

interface StatBlockProps {
  label: string;
  qty: number;
  value: number;
  item: number;
  colorClass: string;
  iconBg: string;
  icon: React.ReactNode;
  badge?: string;
}

function StatBlock({ label, qty, value, item, colorClass, iconBg, icon, badge }: StatBlockProps) {
  return (
    <Card className="neo-card overflow-hidden">
      <CardHeader className="pb-2 pt-4 px-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-lg ${iconBg} border-2 border-[#1C1917] flex items-center justify-center`}
              style={{ boxShadow: "2px 2px 0 #1C1917" }}>
              {icon}
            </div>
            <CardTitle className="text-xs font-black uppercase tracking-widest text-muted-foreground">
              {label}
            </CardTitle>
          </div>
          {badge && (
            <Badge variant="outline" className={`text-xs font-bold ${colorClass} border-2`}>
              {badge}
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="px-4 pb-4">
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: "QTY", val: qty },
            { label: "VALUE", val: value },
            { label: "ITEM", val: item },
          ].map(({ label: l, val }) => (
            <div key={l} className="text-center">
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{l}</p>
              <p className="text-lg font-black text-[#1C1917] leading-tight tabular-nums">
                {fmt(val)}
              </p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export default function SummaryBar({ data }: SummaryBarProps) {
  return (
    <div className="space-y-3">
      {/* 4-column stat grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
        <StatBlock
          label="PO CAR (CR File)"
          qty={data.totalQtyPocar}
          value={data.tpocar}
          item={data.cPocar}
          colorClass="text-blue-600 border-blue-300"
          iconBg="bg-blue-100"
          icon={<ShoppingCart className="w-4 h-4 text-blue-600" />}
          badge={`${fmt(data.totPocar)} Shipment`}
        />
              <StatBlock
          label="Alokasi (AM File)"
          qty={data.qtyPicking1}
          value={data.tpocar1}
          item={data.cPocar1}
          colorClass="text-amber-700 border-amber-300"
          iconBg="bg-amber-100"
          icon={<Layers className="w-4 h-4 text-amber-700" />}
          badge={`${fmt(data.qtyPocar1)} Shipment`}
        />
        <StatBlock
          label="Picking (CR File)"
          qty={data.qtyPicking}
          value={data.tpicking}
          item={data.cPicking}
          colorClass="text-green-700 border-green-300"
          iconBg="bg-green-100"
          icon={<PackageCheck className="w-4 h-4 text-green-700" />}
        />
  
        <StatBlock
          label="Total Order"
          qty={data.qtyTotalOrder}
          value={data.totalPick}
          item={data.totalItemOrder}
          colorClass="text-purple-700 border-purple-300"
          iconBg="bg-purple-100"
          icon={<BarChart3 className="w-4 h-4 text-purple-700" />}
        />
      </div>

      {/* Shipment info bar */}
      <Card className="neo-card">
        <CardContent className="px-4 py-3">
          <div className="flex flex-wrap items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-blue-600" />
              <span className="text-muted-foreground font-medium">Total Shipment CR File:</span>
              <span className="font-black text-blue-600">{fmt(data.totPocar)}</span>
            </div>
            <Separator orientation="vertical" className="h-4 hidden sm:block" />
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-amber-600" />
              <span className="text-muted-foreground font-medium">Total Shipment AM File:</span>
              <span className="font-black text-amber-600">{fmt(data.qtyPocar1)}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
