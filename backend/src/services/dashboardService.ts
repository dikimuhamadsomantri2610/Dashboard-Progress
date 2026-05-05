import oracledb from "oracledb";
import { getConnection } from "../config/database";

// ─── Type Definitions ──────────────────────────────────────────────────────────

export interface SummaryData {
  // PO CAR (Regular)
  tpocar: number;
  tpicking: number;
  pct: number;
  totPocar: number;
  totalQtyPocar: number;
  qtyPicking: number;
  cPocar: number;
  cPicking: number;

  // Alokasi (BK3)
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

  // Calculated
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
  storeName: string;
  qtyOrder: number;
  qtyPick: number;
  valueOrder: number;
  valuePick: number;
  pct: number;
}


// ─── Service Functions ──────────────────────────────────────────────────────────

/**
 * Ambil ringkasan data PO CAR, Alokasi, dan waktu picking.
 * Menggantikan beberapa query PHP dari index.php.
 */
export async function getSummary(): Promise<SummaryData> {
  const connection = await getConnection();
  try {
    // Query 1: Summary DAY (PO CAR regular)
    const resSummaryDay = await connection.execute<Record<string, any>>(
      `SELECT 
        SUM(cost_po_car)    AS tpocar,
        SUM(cost_pick)      AS tpicking,
        ROUND((SUM(cost_pick)/NULLIF(SUM(cost_po_car),0))*100, 2) AS pct,
        COUNT(sum_po_car)   AS tot_pocar,
        SUM(sum_po_car)     AS total_qty_pocar,
        SUM(sum_pick)       AS qty_picking,
        SUM(count_po_car)   AS cpocar,
        SUM(count_pick)     AS cpicking
       FROM REPORT_SUMMARY_ALL_STORE_DAY
       WHERE tgl_proses = TRUNC(SYSDATE)`,
      [],
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );

    // Query 2: Summary BK3 (Alokasi)
    const resSummaryBK3 = await connection.execute(
      `SELECT 
        SUM(cost_po_car)    AS tpocar,
        SUM(cost_pick)      AS tpicking,
        ROUND((SUM(cost_pick)/NULLIF(SUM(cost_po_car),0))*100, 2) AS pct,
        COUNT(sum_po_car)   AS qty_pocar,
        SUM(sum_pick)       AS qty_picking,
        SUM(count_po_car)   AS cpocar,
        SUM(count_pick)     AS cpicking
       FROM REPORT_SUMMARY_ALL_STORE_BK3
       WHERE tgl_proses = TRUNC(SYSDATE)`,
      [],
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );

    // Query 3: Waktu picking
    const resWaktu = await connection.execute(
      `SELECT 
        TO_CHAR(MIN(picking_date), 'hh24:mi') AS pick_start,
        TO_CHAR(MAX(picking_date), 'hh24:mi') AS pick_end
       FROM PTL_PICK_DETAIL
       WHERE TRUNC(created_at) = TRUNC(SYSDATE)`,
      [],
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );

    const d = (resSummaryDay.rows?.[0] as Record<string, number>) ?? {};
    const b = (resSummaryBK3.rows?.[0] as Record<string, number>) ?? {};
    const w = (resWaktu.rows?.[0] as Record<string, string>) ?? {};

    const tpocar = Number(d["TPOCAR"] ?? 0);
    const tpicking = Number(d["TPICKING"] ?? 0);
    const pct = Number(d["PCT"] ?? 0);
    const totPocar = Number(d["TOT_POCAR"] ?? 0);
    const totalQtyPocar = Number(d["TOTAL_QTY_POCAR"] ?? 0);
    const qtyPicking = Number(d["QTY_PICKING"] ?? 0);
    const cPocar = Number(d["CPOCAR"] ?? 0);
    const cPicking = Number(d["CPICKING"] ?? 0);

    const tpocar1 = Number(b["TPOCAR"] ?? 0);
    const tpicking1 = Number(b["TPICKING"] ?? 0);
    const pct1 = Number(b["PCT"] ?? 0);
    const qtyPocar1 = Number(b["QTY_POCAR"] ?? 0);
    const qtyPicking1 = Number(b["QTY_PICKING"] ?? 0);
    const cPocar1 = Number(b["CPOCAR"] ?? 0);
    const cPicking1 = Number(b["CPICKING"] ?? 0);

    // Calculated fields (dari PHP index.php)
    const totalPo = tpocar + tpocar1;
    const totalPick = tpicking + tpicking1;
    const totalQtyPick = qtyPicking + qtyPicking1;
    const qtyTotalOrder = totalQtyPocar + qtyPicking1;
    const totalItemOrder = cPocar + cPocar1;
    const totalItemPick = cPicking + cPicking1;
    const pctTotalV = totalPo > 0 ? (totalPick / totalPo) * 100 : 0;
    const pctTotalQ = qtyTotalOrder > 0 ? (totalQtyPick / qtyTotalOrder) * 100 : 0;
    const pctQ = Math.round(pctTotalQ * 0.7 * 100) / 100;
    const pctV = Math.round(pctTotalV * 0.3 * 100) / 100;
    const pctTotalW = pctQ + pctV;
    const pctItem = totalItemOrder > 0 ? (totalItemPick / totalItemOrder) * 100 : 0;

    return {
      tpocar, tpicking, pct, totPocar, totalQtyPocar, qtyPicking, cPocar, cPicking,
      tpocar1, tpicking1, pct1, qtyPocar1, qtyPicking1, cPocar1, cPicking1,
      pickStart: w["PICK_START"] ?? "-",
      pickEnd: w["PICK_END"] ?? "-",
      totalPo, totalPick, totalQtyPick, qtyTotalOrder, totalItemOrder, totalItemPick,
      pctTotalV, pctTotalQ, pctTotalW, pctItem,
    };
  } finally {
    await connection.close();
  }
}

/**
 * Ambil data tabel progress (menggantikan query progress_tmp dari index.php).
 */
export async function getProgressData(): Promise<ProgressRow[]> {
  const connection = await getConnection();
  try {
    // Jalankan stored procedure refresh data
    await connection.execute(`BEGIN dashboard3; END;`);

    const result = await connection.execute(
      `SELECT 
        CASE WHEN SUBSTR(DESCRIPTION,1,7) = 'CONFIRM' THEN 'ERR' 
             ELSE SUBSTR(DESCRIPTION,1,3) END AS status,
        CASE  
          WHEN DESCRIPTION = 'DEFAULT MASUK DARI SCALE'              THEN 'Container Id belum Picking EPS'
          WHEN DESCRIPTION = 'ERROR PUTAWAY RESPONSE DARI SCALE'     THEN 'Error Putaway Response From SCALE'
          WHEN DESCRIPTION = 'PTL PUTAWAY DARI EPS'                  THEN 'PTL Putaway From EPS'
          WHEN DESCRIPTION = 'CREATE FILE TO EPS'                    THEN 'Buat File Container Id Untuk EPS'
          WHEN DESCRIPTION = 'ODL'                                   THEN 'Container Id yang disiapkan ODL'
          WHEN DESCRIPTION = 'DOWNLOAD'                              THEN 'Container Id berhasil masuk SERVER EPS'
          WHEN DESCRIPTION = 'PROSES PICKING MASUK EPS'             THEN 'Container Id siap masuk SCALE'
          WHEN DESCRIPTION = 'PUTAWAY BERHASIL KIRIM KE SCALE'      THEN 'Container Id berhasil masuk SCALE'
          WHEN DESCRIPTION = 'ERR MULTI JALUR'                       THEN 'Container Id multi Jalur/Allocate'
          WHEN DESCRIPTION = 'CONTAINER ID NON EPS'                  THEN 'Picking PDT'
          ELSE DESCRIPTION
        END AS description,
        TTL AS total, REC AS rec, PCT AS pct,
        FLAG AS flag, FLAG_PUTAWAY_SEND AS flagPutawaySend,
        TO_CHAR(CREATED_AT, 'DD-MM-YYYY HH24:MI:SS') AS createdAt
       FROM progress_tmp
       WHERE DESCRIPTION <> 'ERR LOCATION_PICK'
       ORDER BY 
         CASE DESCRIPTION
           WHEN 'ODL'                            THEN 0
           WHEN 'DOWNLOAD'                       THEN 1
           WHEN 'CREATE FILE TO EPS'             THEN 2
           WHEN 'DEFAULT MASUK DARI SCALE'       THEN 3
           WHEN 'Total Container_Id PTL'         THEN 4
           WHEN 'PROSES PICKING MASUK EPS'       THEN 5
           WHEN 'PUTAWAY BERHASIL KIRIM KE SCALE' THEN 6
           WHEN 'ERROR SAAT PENGAMBILAN XML PUTAWAY DARI TABEL' THEN 7
           ELSE 8
         END`,
      [],
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );

    return (result.rows ?? []).map((row) => {
      const r = row as Record<string, unknown>;
      return {
        description: String(r["DESCRIPTION"] ?? ""),
        status: String(r["STATUS"] ?? ""),
        total: Number(r["TOTAL"] ?? 0),
        rec: Number(r["REC"] ?? 0),
        pct: Number(r["PCT"] ?? 0),
        flag: String(r["FLAG"] ?? ""),
        flagPutawaySend: String(r["FLAGPUTAWAYSEND"] ?? ""),
        createdAt: String(r["CREATEDAT"] ?? ""),
      };
    });
  } finally {
    await connection.close();
  }
}

/**
 * Ambil data gelombang picking (CEKPLAY_TAB) — menggantikan Sqlplay1 di index.php.
 */
export async function getPlayData(): Promise<PlayData[]> {
  const connection = await getConnection();
  try {
    const result = await connection.execute(
      `SELECT PLAY, NVL(ODL,0) AS odl, SEQ, NVL(TOKO,0) AS toko
       FROM CEKPLAY_TAB
       WHERE TRUNC(time1) = TRUNC(SYSDATE)
       ORDER BY SEQ`,
      [],
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );

    return (result.rows ?? []).map((row) => {
      const r = row as Record<string, unknown>;
      return {
        seq: Number(r["SEQ"] ?? 0),
        play: String(r["PLAY"] ?? "N"),
        odl: Number(r["ODL"] ?? 0),
        toko: Number(r["TOKO"] ?? 0),
      };
    });
  } finally {
    await connection.close();
  }
}

/**
 * Ambil hitungan container pending, error, hold.
 */
export async function getContainerCounts(): Promise<ContainerCounts> {
  const connection = await getConnection();
  try {
    // Pending containers
    const resPending = await connection.execute(
      `SELECT COUNT(container_id) AS total
       FROM (
         SELECT TRIM(container_id) container_id FROM CSV_ODL_TAB
         WHERE TRUNC(tanggal) = TRUNC(SYSDATE)
         MINUS
         SELECT TRIM(container_id) container_id FROM PTL_PICK_HEADER
         WHERE TRUNC(created_at) = TRUNC(SYSDATE)
       )`,
      [],
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );

    // Warning check (toko > 3)
    const resWarning = await connection.execute(
      `SELECT COUNT(store) AS total
       FROM (
         SELECT (SELECT kd_store FROM CSV_ODL_TAB b WHERE b.container_id = a.container_id 
                 AND TRUNC(tanggal) = TRUNC(SYSDATE) AND ROWNUM=1) store,
                container_id
         FROM (
           SELECT TRIM(container_id) container_id FROM CSV_ODL_TAB WHERE TRUNC(tanggal) = TRUNC(SYSDATE)
           MINUS
           SELECT TRIM(container_id) container_id FROM PTL_PICK_HEADER WHERE TRUNC(created_at) = TRUNC(SYSDATE)
         ) a
       )
       HAVING COUNT(store) > 3
       GROUP BY store`,
      [],
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );

    // Error containers (ERR_LOCATION_PICK)
    const resError = await connection.execute(
      `SELECT COUNT(a.container_id) AS total
       FROM PTL_PICK_HEADER a
       WHERE a.container_id IN (SELECT container_id FROM ERR_LOCATION_PICK)`,
      [],
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );

    // Error lines
    const resErrorLines = await connection.execute(
      `SELECT COUNT(a.container_id) AS total
       FROM PTL_PICK_HEADER a, PTL_PICK_DETAIL b
       WHERE a.container_id = b.container_id
         AND a.container_id IN (SELECT container_id FROM ERR_LOCATION_PICK)`,
      [],
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );

    // Hold count
    const resHold = await connection.execute(
      `SELECT COUNT(store) AS total FROM WOH_HDR_LOG WHERE TRUNC(created_at) = TRUNC(SYSDATE)`,
      [],
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );

    const p = (resPending.rows?.[0] as Record<string, number>) ?? {};
    const e = (resError.rows?.[0] as Record<string, number>) ?? {};
    const el = (resErrorLines.rows?.[0] as Record<string, number>) ?? {};
    const h = (resHold.rows?.[0] as Record<string, number>) ?? {};

    return {
      pendingContainers: Number(p["TOTAL"] ?? 0),
      errorContainers: Number(e["TOTAL"] ?? 0),
      errorLines: Number(el["TOTAL"] ?? 0),
      hasWarning: (resWarning.rows?.length ?? 0) > 0,
      holdCount: Number(h["TOTAL"] ?? 0),
    };
  } finally {
    await connection.close();
  }
}

/**
 * Ambil data list progress ALL AISLE
 */
export async function getAisleProgress(): Promise<AisleRow[]> {
  const connection = await getConnection();
  try {
    const result = await connection.execute(
      `SELECT 
        A.AISLE as "aisle", 
        SUM(A.QTY_ORDER) as "qtyOrder", 
        SUM(A.QTY_PICK) as "qtyPick",
        ROUND(CASE WHEN SUM(A.QTY_ORDER) > 0 THEN (SUM(A.QTY_PICK) / SUM(A.QTY_ORDER)) * 100 ELSE 0 END, 2) as "pct"
      FROM (
        SELECT SUBSTR(PICK_LOCATION, 1, 2) as AISLE, ALLOC_QTY as QTY_ORDER, CONFIRM_QTY as QTY_PICK 
        FROM PTL_PICK_DETAIL 
        WHERE TRUNC(CREATED_AT) = TRUNC(SYSDATE)
      ) A
      GROUP BY A.AISLE
      ORDER BY A.AISLE ASC`,
      [],
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );

    return (result.rows ?? []).map((row) => {
      const r = row as Record<string, unknown>;
      return {
        aisle: String(r["aisle"] ?? "-"),
        qtyOrder: Number(r["qtyOrder"] ?? 0),
        qtyPick: Number(r["qtyPick"] ?? 0),
        pct: Number(r["pct"] ?? 0),
      };
    });
  } catch (err) {
    // If table doesn't exist, ignore and return empty (untuk dev)
    console.error("Error getAisleProgress:", err);
    return [];
  } finally {
    await connection.close();
  }
}

/**
 * Ambil data list progress ALL STORE
 */
export async function getStoreProgress(): Promise<StoreRow[]> {
  const connection = await getConnection();
  try {
    const result = await connection.execute(
      `SELECT 
        STORE as "store", 
        SUM_PO_CAR as "qtyOrder", 
        SUM_PICK as "qtyPick",
        COST_PO_CAR as "valueOrder",
        COST_PICK as "valuePick",
        CASE WHEN COST_PO_CAR > 0 THEN ROUND((COST_PICK / COST_PO_CAR) * 100, 2) ELSE 0 END as "pct"
      FROM REPORT_SUMMARY_ALL_STORE_DAY
      WHERE TRUNC(TGL_PROSES) = TRUNC(SYSDATE)
      ORDER BY CASE WHEN COST_PO_CAR > 0 THEN ROUND((COST_PICK / COST_PO_CAR) * 100, 2) ELSE 0 END ASC, STORE ASC`,
      [],
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );

    return (result.rows ?? []).map((row) => {
      const r = row as Record<string, unknown>;
      return {
        store: String(r["store"] ?? "-"),
        storeName: String(r["storeName"] ?? ""),
        qtyOrder: Number(r["qtyOrder"] ?? 0),
        qtyPick: Number(r["qtyPick"] ?? 0),
        valueOrder: Number(r["valueOrder"] ?? 0),
        valuePick: Number(r["valuePick"] ?? 0),
        pct: Number(r["pct"] ?? 0),
      };
    });
  } catch (err) {
    console.error("Error getStoreProgress:", err);
    return [];
  } finally {
    await connection.close();
  }
}

