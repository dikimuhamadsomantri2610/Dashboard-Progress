// Tipe data yang dikembalikan dari backend API

export interface SummaryData {
  // PO CAR (Regular - REPORT_SUMMARY_ALL_STORE_DAY)
  tpocar: number;
  tpicking: number;
  pct: number;
  totPocar: number;
  totalQtyPocar: number;
  qtyPicking: number;
  cPocar: number;
  cPicking: number;

  // Alokasi (BK3 - REPORT_SUMMARY_ALL_STORE_BK3)
  tpocar1: number;
  tpicking1: number;
  pct1: number;
  qtyPocar1: number;
  qtyPicking1: number;
  cPocar1: number;
  cPicking1: number;

  // Waktu picking
  pickStart: string;
  pickEnd: string;

  // Kalkulasi total
  totalPo: number;
  totalPick: number;
  totalQtyPick: number;
  qtyTotalOrder: number;
  totalItemOrder: number;
  totalItemPick: number;
  pctTotalV: number;
  pctTotalQ: number;
  pctTotalW: number;
  pctItem: number;
}

export interface ProgressRow {
  description: string;
  status: string;
  total: number;
  rec: number;
  pct: number;
  flag: string;
  flagPutawaySend: string;
  createdAt: string;
}

export interface PlayData {
  seq: number;
  play: string;
  odl: number;
  toko: number;
}

export interface ContainerCounts {
  pendingContainers: number;
  errorContainers: number;
  errorLines: number;
  hasWarning: boolean;
  holdCount: number;
}

export interface AisleRow {
  aisle: string;
  qtyOrder: number;
  qtyPick: number;
  pct: number;
}

export interface StoreRow {
  store: string;
  storeName?: string;
  qtyOrder: number;
  qtyPick: number;
  valueOrder: number;
  valuePick: number;
  pct: number;
}


export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}
