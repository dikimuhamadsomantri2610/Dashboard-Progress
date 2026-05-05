import { Request, Response } from "express";
import {
  getSummary,
  getProgressData,
  getPlayData,
  getContainerCounts,
  getAisleProgress,
  getStoreProgress,
} from "../services/dashboardService";

/**
 * GET /api/dashboard/summary
 * Mengembalikan ringkasan PO CAR, Alokasi, waktu picking, dan service level.
 */
export async function summary(req: Request, res: Response): Promise<void> {
  try {
    const data = await getSummary();
    res.json({ success: true, data });
  } catch (error) {
    console.error("[summary] Error:", error);
    res.status(500).json({
      success: false,
      message: "Gagal mengambil data summary",
      error: error instanceof Error ? error.message : String(error),
    });
  }
}

/**
 * GET /api/dashboard/progress
 * Mengembalikan tabel progress container (dari progress_tmp).
 */
export async function progress(req: Request, res: Response): Promise<void> {
  try {
    const data = await getProgressData();
    res.json({ success: true, data });
  } catch (error) {
    console.error("[progress] Error:", error);
    res.status(500).json({
      success: false,
      message: "Gagal mengambil data progress",
      error: error instanceof Error ? error.message : String(error),
    });
  }
}

/**
 * GET /api/dashboard/play
 * Mengembalikan data gelombang picking (CEKPLAY_TAB).
 */
export async function play(req: Request, res: Response): Promise<void> {
  try {
    const data = await getPlayData();
    res.json({ success: true, data });
  } catch (error) {
    console.error("[play] Error:", error);
    res.status(500).json({
      success: false,
      message: "Gagal mengambil data play",
      error: error instanceof Error ? error.message : String(error),
    });
  }
}

/**
 * GET /api/dashboard/containers
 * Mengembalikan hitungan container pending, error, hold.
 */
export async function containers(req: Request, res: Response): Promise<void> {
  try {
    const data = await getContainerCounts();
    res.json({ success: true, data });
  } catch (error) {
    console.error("[containers] Error:", error);
    res.status(500).json({
      success: false,
      message: "Gagal mengambil data containers",
      error: error instanceof Error ? error.message : String(error),
    });
  }
}

/**
 * GET /api/dashboard/aisle
 * Mengembalikan data progress list per koridor (AISLE).
 */
export async function aisle(req: Request, res: Response): Promise<void> {
  try {
    const data = await getAisleProgress();
    res.json({ success: true, data });
  } catch (error) {
    console.error("[aisle] Error:", error);
    res.status(500).json({
      success: false,
      message: "Gagal mengambil data aisle",
      error: error instanceof Error ? error.message : String(error),
    });
  }
}

/**
 * GET /api/dashboard/store
 * Mengembalikan data progress list per toko (STORE).
 */
export async function store(req: Request, res: Response): Promise<void> {
  try {
    const data = await getStoreProgress();
    res.json({ success: true, data });
  } catch (error) {
    console.error("[store] Error:", error);
    res.status(500).json({
      success: false,
      message: "Gagal mengambil data store",
      error: error instanceof Error ? error.message : String(error),
    });
  }
}

