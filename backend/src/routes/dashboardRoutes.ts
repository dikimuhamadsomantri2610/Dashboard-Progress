import { Router } from "express";
import {
  summary,
  progress,
  play,
  containers,
  aisle,
  store,
} from "../controllers/dashboardController";

const router = Router();

/**
 * @route  GET /api/dashboard/summary
 * @desc   Ringkasan PO CAR, Alokasi, Service Level, waktu picking
 */
router.get("/summary", summary);

/**
 * @route  GET /api/dashboard/progress
 * @desc   Tabel progress container (ODL, DOWNLOAD, CREATE FILE, dll.)
 */
router.get("/progress", progress);

/**
 * @route  GET /api/dashboard/play
 * @desc   Data gelombang picking (CEKPLAY_TAB, play 1-10)
 */
router.get("/play", play);

/**
 * @route  GET /api/dashboard/containers
 * @desc   Hitungan container pending, error lokasi, hold
 */
router.get("/containers", containers);

/**
 * @route  GET /api/dashboard/aisle
 * @desc   Data list progress per koridor (AISLE)
 */
router.get("/aisle", aisle);

/**
 * @route  GET /api/dashboard/store
 * @desc   Data list progress per toko (STORE)
 */
router.get("/store", store);

export default router;

